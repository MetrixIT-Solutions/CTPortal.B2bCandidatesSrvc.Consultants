/**
 * Copyright (C) SkillworksIT Solutions Pvt Ltd - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by SkillworksIT <contact@skillworksit.com>, Aug 2024
 */

const beeSrvcImpl = require('./srvcimpls/B2bEuExprtnsSrvcImpl');

const bEuDao = require('../daos/B2bEndUsersDaos');
const bEuExprDaoimpl = require('../daos/daosimpls/B2bEuExprtnsDaosImpl');
const bEuExprDao = require('../daos/B2bEuExprtnsDaos');
const bEuWrkAuths = require('../schemas/B2BEndUsersWrkAuths');
const bEuPrfls = require('../schemas/B2BEndUsersProfiles');
const bEuExprtnsSrvcImpl = require('./srvcimpls/B2bEuExprtnsSrvcImpl')

const getExpData = (cType) => {
  bEuExprtnsSrvcImpl.getExpDataByAsync(cType);
}

const setEuLcsData = (userD, euInvWAuth, euPrfData, adrsData, tData) => {
  beeSrvcImpl.setEuLcsData(userD, euInvWAuth, euPrfData, adrsData, tData);
}

const getB2bEuExpirationsList = (reqBody, tData, callback) => {
  const obj = bEuExprDaoimpl.getExpirationList(reqBody, tData);
  bEuExprDao.getB2bEuExpirationsList(obj.qry, obj.sort, reqBody, callback);
}

const putB2bEuExpirationUpdate = (reqBody, id, tData, callback) => {
  const obj = bEuExprDaoimpl.updateEndUsrExprtnData(reqBody, id, tData);
  bEuExprDao.putB2bEuExpirationUpdate(obj.query, obj.upObj, (resObj) => {
    if(resObj.status === '200') {
      const data = Object.assign({}, resObj.resData.result.toObject());
      const euExprtnsLc = bEuExprDaoimpl.setEuExprtnsLcData(data, tData);
      bEuDao.commonCreateFunc(euExprtnsLc, (resLcObj) => {});
    }
    callback(resObj);
  });
}

const putB2bEuExpirationVrfctnUpdate = (id, tData, callback) => {
  const obj = bEuExprDaoimpl.updateEndUsrExprtnVrfctnData(id, tData);
  bEuExprDao.putB2bEuExpirationUpdate(obj.query, obj.upObj, (resObj) => {
    if(resObj.status === '200') {
      const data = Object.assign({}, resObj.resData.result.toObject());
      const euExprtnsLc = bEuExprDaoimpl.setEuExprtnsLcData(data, tData);
      bEuDao.commonCreateFunc(euExprtnsLc, (resLcObj) => {});
      if(data.type == 'WrkAuth'){
        const obj1 = bEuExprDaoimpl.updateWrkAuthData(data, tData);
        bEuDao.commonUpdateData(bEuWrkAuths, obj1.query, obj1.upObj, (resObj1) => {});
      } else if(data.type == 'SSN') {
        const obj2 = bEuExprDaoimpl.updateSsnData(data, tData);
        bEuDao.commonUpdateData(bEuPrfls, obj2.query, obj2.upObj, (resObj2) => {});
      }
    }
    callback(resObj);
  });
}

const getB2bEuExprtnsListByUser = (reqBody, tData, callback) => {
    bEuExprtnsSrvcImpl.getEuExprtnsListByUserWithAsync(reqBody, tData, callback);
}

const getB2bEuExprtnsIdsList = (reqBody, tData, callback) => {
  const obj = bEuExprDaoimpl.getExpirationListByUser(reqBody, 'Ids', tData);
  bEuExprDao.getB2bEuExpirationsList(obj.query, obj.sort, reqBody, callback);
}

module.exports = {
  setEuLcsData, getB2bEuExpirationsList, putB2bEuExpirationUpdate, putB2bEuExpirationVrfctnUpdate, getB2bEuExprtnsListByUser, getB2bEuExprtnsIdsList, getExpData
};
