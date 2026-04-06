/**
 * Copyright (C) SkillworksIT Solutions Pvt Ltd - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by SkillworksIT <contact@skillworksit.com>, Aug 2024
 */

const bEuExprtns = require('../schemas/B2bEndUsersExprtns');
const SetRes = require('../SetRes');
const logger = require('../lib/logger');

const getB2bEuExpirationsList = (query, sort, body, callback) => {
  const { pgNum, limit } = body;
  let resultObj = { expirationListCount: 0, expirationList: [] };
  bEuExprtns.find(query).skip((pgNum - 1) * limit).limit(limit).sort(sort).then((resObj) => {
    if (resObj && resObj.length > 0) {
      expirationTotalCount(query, resObj, callback);
    } else {
      const noData = SetRes.noData(resultObj);
      callback(noData);
    }
  }).catch((error) => {
    logger.error('Un-known Error in daos/B2bEndUsersDaos.js, at getB2bEuExpirationsList:' + error);
    const err = SetRes.unKnownErr(resultObj);
    callback(err);
  });
}

const putB2bEuExpirationUpdate = (query, updateObj, callback) => {
  bEuExprtns.findOneAndUpdate(query, { $set: updateObj }, { new: true }).then((resObj) => {
    if (resObj && resObj._id) {
      const resMsg = SetRes.successRes(resObj);
      callback(resMsg);
    } else {
      const uf = SetRes.updateFailed({});
      callback(uf);
    }
  }).catch((err) => {
    logger.error('Unknown Error in daos/EuUserAuthsDaos.js.js at putB2bEuExpirationUpdate: ' + err);
    const errMsg = SetRes.unKnownErr({});
    callback(errMsg);
  });
}

const getB2bEuExpirationsListByUser = (query, callback) => {
  bEuExprtns.find(query).sort({ cDtStr: -1 }).then((resObj) => {
    if (resObj && resObj.length > 0) {
      const result = SetRes.successRes(resObj);
      callback(result);
    } else {
      const noData = SetRes.noData([]);
      callback(noData);
    }
  }).catch((error) => {
    logger.error('Un-known Error in daos/B2bEndUsersDaos.js, at getB2bEuExpirationsListByUser:' + error);
    const err = SetRes.unKnownErr([]);
    callback(err);
  });
}

const getB2bEuExpirationsListByAggQry = (query, callback) => {
  bEuExprtns.aggregate(query).then((resObj) => {
    if (resObj && resObj.length > 0) {
      const result = SetRes.successRes(resObj);
      callback(result);
    } else {
      const noData = SetRes.noData([]);
      callback(noData);
    }
  }).catch((error) => {
    logger.error('Un-known Error in daos/B2bEndUsersDaos.js, at getB2bEuExpirationsListByAggQry:' + error);
    const err = SetRes.unKnownErr([]);
    callback(err);
  });
}

module.exports = {
  getB2bEuExpirationsList, putB2bEuExpirationUpdate, getB2bEuExpirationsListByUser, getB2bEuExpirationsListByAggQry
};

const expirationTotalCount = (query, resObj, callback) => {
  let resultObj = { expirationListCount: resObj.length, expirationList: resObj };
  bEuExprtns.countDocuments(query).then((resultCount) => {
    if (resultCount) {
      resultObj = { expirationListCount: resultCount, expirationList: resObj };
      const result = SetRes.successRes(resultObj);
      callback(result);
    } else {
      const result = SetRes.successRes(resultObj);
      callback(result);
    }
  }).catch((error) => {
    logger.error('Un-known Error in daos/B2bEndUsersDaos.js, at expirationTotalCount:' + error);
    const result = SetRes.successRes(resultObj);
    callback(result);
  });
}
