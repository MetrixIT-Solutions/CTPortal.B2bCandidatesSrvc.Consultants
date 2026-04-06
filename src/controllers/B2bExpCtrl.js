/**
 * Copyright (C) SkillworksIT Solutions Pvt Ltd - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skillworks IT <contact@skillworksit.com>, Aug 2024
 */

    
const SetRes = require('../SetRes');
const B2bEndUsersExprtns = require('../schemas/B2bEndUsersExprtns');
const logger = require('../lib/logger');
const util = require('../lib/util');

const getExpData = (req, res) => {
  const query = { delFlag: false };
  B2bEndUsersExprtns.find(query).sort({ cDtStr: -1 }).then((resObj) => {
    if (resObj && resObj.length > 0) {
      updeExpData(0, query, resObj, [], (resObj1) => {
      util.sendApiRes(res, resObj1);
      });
    } else {
     util.sendApiRes(res, resObj);
    }
  }).catch((error) => {
    logger.error('Un-known Error in daos/B2bExpCtrl.js, at getExpData:' + error);
    const err = SetRes.unKnownErr([]);
  });
}

const updeExpData = (i, query, expData, resData, callback) => {
  if (i < expData.length) {
    const _id = expData[i]._id;
    const q = { ...query, _id };
    const upObj = updateExpData(expData[i]);
    B2bEndUsersExprtns.findOneAndUpdate(q, upObj, { new: true }).then((resObj1) => {
      if (resObj1 && resObj1._id) {
        resData.push({_id, upObj});
        updeExpData(i + 1, query, expData, resData, callback);
      } else {
        updeExpData(i + 1, query, expData, resData, callback);
      }
    }).catch((error) => {
      updeExpData(i + 1, query, expData, resData, callback);
      logger.error('Un-known Error in daos/B2bExpCtrl.js, at updeExpData:' + error);
    })
  } else {
    if (resData.length) {
      const re = SetRes.successRes(resData);
      callback(re);
    } else {
      const uf = SetRes.updateFailed({});
      callback(uf);
    }
  }
}

const updateExpData = (data) => {
  const [strDt, timeWithOffset] = data?.newObj?.strDt?.includes('T') ? data?.newObj?.strDt.split('T') : [data?.newObj?.strDt, null];
  const [expDt, timeWithOffset1] = data?.newObj?.expDt?.includes('T') ? data?.newObj?.expDt.split('T') : [data?.newObj?.expDt, null];
  return {
    newObj: data?.newObj ? {...data?.newObj, strDt, expDt} : {},
    strDtStr: strDt,
    expDtStr: expDt,
  };
}

module.exports = {
  getExpData
}

const setSearchStr = (data) => {
  const newObj = data.newObj;
  const {name, num, status, issPlace, docNum, card} = newObj;
  if (data.type == "i94") {
    const i94Num = num ? num + "<#$>" : "";
    const i94SrchStr = data.type + "<#$>" + i94Num;
    return i94SrchStr;
  } else if (data.type == "Visa") {
    const visaStatus = status ? status + "<#$>" : "";
    const visaSrchStr = data.type + "<#$>" + visaStatus;
    return visaSrchStr;
  } else if (data.type == "Passport") {
    const psprtNum = num ? num + "<#$>" : "";
    const psprtIssPlace = issPlace ? issPlace + "<#$>" : "";
    const psprtDocNum = docNum ? docNum + "<#$>" : "";
    const psprtSrchStr = data.type + "<#$>" + psprtNum + psprtIssPlace + psprtDocNum;
    return psprtSrchStr;
  } else if (data.type == "USid") {
    const unidType = name ? name + "<#$>" : '';
    const usaNatID = num ? num + "<#$>" : "";
    const unidSrchStr = 'USA National ID' + "<#$>" + unidType + usaNatID;
    return unidSrchStr;
  } else if (data.type == "WrkAuth") {
    const cardNum = card?.num ? card.num + "<#$>" : "";
    const cardRcptNum = card?.receiptNum ? card.receiptNum + "<#$>" : "";
    const uscisNum = card?.uscisNum ? card.uscisNum + "<#$>" : "";
    const sevisNum = card?.sevisNum ? card.sevisNum + "<#$>" : "";
    const position = card?.position ? card.position + "<#$>" : "";
    const vStatus = status ? status + "<#$>" : "";
    const wrkAthSrcStr = 'Work Authorization' + "<#$>" + cardNum + cardRcptNum + uscisNum + sevisNum + position + vStatus;
    return wrkAthSrcStr;
  } else {
    const number = num ? num : '';
    const ssnSrchStr = data.type + '<#$>' + number
    return ssnSrchStr;
  }
};