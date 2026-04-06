/**
 * Copyright (C) SkillworksIT Solutions Pvt Ltd - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skillworks IT <contact@skillworksit.com>, Aug 2024
 */

const SetRes = require('../SetRes');
const logger = require('../lib/logger');
const B2BEndUsers = require('../schemas/B2BEndUsers');
const B2BEndUsersSsns = require('../schemas/B2BEndUsersSsns');
const {uniq} = require('../consts/B2bEndUsersConsts.json');

const b2bEUsersAm = require('../schemas/B2BEndUsersAm');
const b2bEUsersAz = require('../schemas/B2BEndUsersAz');
const b2bEUsersBm = require('../schemas/B2BEndUsersBm');
const b2bEUsersBz = require('../schemas/B2BEndUsersBz');
const b2bEUsersC = require('../schemas/B2BEndUsersC');
const b2bEUsersD = require('../schemas/B2BEndUsersD');
const b2bEUsersE = require('../schemas/B2BEndUsersE');
const b2bEUsersF = require('../schemas/B2BEndUsersF');
const b2bEUsersG = require('../schemas/B2BEndUsersG');
const b2bEUsersH = require('../schemas/B2BEndUsersH');
const b2bEUsersIquvxyz = require('../schemas/B2BEndUsersIquvxyz');
const b2bEUsersJm = require('../schemas/B2BEndUsersJm');
const b2bEUsersJz = require('../schemas/B2BEndUsersJz');
const b2bEUsersKm = require('../schemas/B2BEndUsersKm');
const b2bEUsersKz = require('../schemas/B2BEndUsersKz');
const b2bEUsersL = require('../schemas/B2BEndUsersL');
const b2bEUsersMm = require('../schemas/B2BEndUsersMm');
const b2bEUsersMz = require('../schemas/B2BEndUsersMz');
const b2bEUsersNo = require('../schemas/B2BEndUsersNo');
const b2bEUsersP = require('../schemas/B2BEndUsersP');
const b2bEUsersR = require('../schemas/B2BEndUsersR');
const b2bEUsersSm = require('../schemas/B2BEndUsersSm');
const b2bEUsersSz = require('../schemas/B2BEndUsersSz');
const b2bEUsersT = require('../schemas/B2BEndUsersT');
const b2bEUsersW = require('../schemas/B2BEndUsersW');
const b2bEUsersNum = require('../schemas/B2BEndUsersNum');
const B2BEndUsersProfiles = require('../schemas/B2BEndUsersProfiles');
const bEuAdrs = require('../schemas/B2BEndUsersAdrs');
const eiArr = [b2bEUsersAm, b2bEUsersAz, b2bEUsersBm, b2bEUsersBz, b2bEUsersC, b2bEUsersD, b2bEUsersE, b2bEUsersF, b2bEUsersG, b2bEUsersH, b2bEUsersIquvxyz, b2bEUsersJm, b2bEUsersJz, b2bEUsersKm, b2bEUsersKz, b2bEUsersL, b2bEUsersMm, b2bEUsersMz, b2bEUsersNo, b2bEUsersP, b2bEUsersR, b2bEUsersSm, b2bEUsersSz, b2bEUsersT, b2bEUsersW, b2bEUsersNum];

const getB2bCnsltntsList = (query, body, callback) => {
  const {pgNum, limit} = body;
  let resultObj = { consultantsListCount: 0, consultantsList: [] };
  B2BEndUsers.find(query).skip((pgNum - 1) * limit).limit(limit).sort({ cDtStr: -1 }).then((resObj) => {
    if (resObj && resObj.length > 0) {
      cnsltntsTotalCount(query, resObj, callback);
    } else {
      const noData = SetRes.noData(resultObj);
      callback(noData);
    }
  }).catch((error) => {
    logger.error('Un-known Error in daos/B2bEndUsersDaos.js, at getB2bCnsltntsList:' + error);
    const err = SetRes.unKnownErr(resultObj);
    callback(err);
  });
}

const getB2bCnsltntData = (query, callback) => {
  B2BEndUsers.findOne(query).then((resObj) => {
    if (resObj && resObj._id) {
      const result = SetRes.successRes(resObj);
      callback(result);
    } else {
      const noData = SetRes.noData({});
      callback(noData);
    }
  }).catch((error) => {
    logger.error('Un-known Error in daos/B2bEndUsersDaos.js, at getB2bCnsltntData:' + error);
    const err = SetRes.unKnownErr({});
    callback(err);
  });
}

const deleteEndUserSsn = (query, callback) => {
  B2BEndUsersSsns.deleteMany(query).then((resObj) => {
    // if (resObj && resObj.deletedCount > 0) {
      const result = SetRes.successRes('Candidate sessions deleted successfully');
      callback(result);
    // } else {
    //   const df = SetRes.deleteFailed({});
    //   callback(df);
    // }
  }).catch((error) => {
    logger.error('Un-known Error in daos/B2bEndUsersDaos.js, at deleteEndUserSsn:' + error);
    const err = SetRes.unKnownErr({});
    callback(err);
  });
}

const commonCreateFunc = (createObj, callback) => {
  createObj.save().then((resObj) => {
    if (resObj && resObj._id) {
      const result = SetRes.successRes(resObj);
      callback(result);
    } else {
      const sf = SetRes.createFailed({});
      callback(sf);
    }
  }).catch((error) => {
    if (error.keyPattern && error.keyPattern.myPrimary) {
      logger.error('Uniqueness(myPrimary) Error in daos/B2bEndUsersDaos.js, at commonCreateFunc:' + error);
      const err = SetRes.uniqueErr(uniq.emlErr);
      callback(err);
    } else if(error.keyPattern && error.keyPattern.refUID) {
      logger.error('Uniqueness(refUID) Error in daos/B2bEndUsersDaos.js, at commonCreateFunc:' + error);
      const err = SetRes.uniqueErr(uniq.uidErr);
      callback(err);
    } else {
      logger.error('Un-known Error in daos/B2bEndUsersDaos.js, at commonCreateFunc:' + error);
      const err = SetRes.unKnownErr({});
      callback(err);
    }
  });
}

const getB2bConsultantViewAgg = (query, callback) => {
  B2BEndUsers.aggregate(query).then((resObj) => {
    if (resObj && resObj.length) {
      const result = SetRes.successRes(resObj[0]);
      callback(result);
    } else {
      const noData = SetRes.noData({});
      callback(noData);
    }
  }).catch((error) => {
    logger.error('Un-known Error in daos/B2bEndUsersDaos.js, at getB2bConsultantViewAgg:' + error);
    const err = SetRes.unKnownErr({});
    callback(err);
  })
}

const postB2bCnsltntUpdate = (query, updateObj, callback) => {
  B2BEndUsers.findOneAndUpdate(query, updateObj, { new: true }).then((resObj) => {
    if (resObj && resObj._id) {
      const result = SetRes.successRes(resObj);
      callback(result);
    } else {
      const uf = SetRes.updateFailed({});
      callback(uf);
    }
  }).catch((error) => {
    logger.error('Un-known Error in daos/B2bEndUsersDaos.js, at postB2bCnsltntUpdate:' + error);
    const result = SetRes.unKnownErr({});
    callback(result);
  });
}

const proDelete = (query, updateObj, callback) => {
  B2BEndUsersProfiles.findOneAndUpdate(query, updateObj, { new: true }).then((resObj) => {
    if (resObj && resObj._id) {
      const result = SetRes.successRes(resObj);
      callback(result);
    } else {
      const uf = SetRes.updateFailed({});
      callback(uf);
    }
  }).catch((error) => {
    logger.error('Un-known Error in daos/B2bEndUsersDaos.js, at proDelete:' + error);
    const result = SetRes.unKnownErr({});
    callback(result);
  });
}

const eUserUpdateByEId = (query, updateObj, uc, callback) => {  
  eiArr[uc].findOneAndUpdate(query, { $set: updateObj }, { new: true }).then((resObj) => {
    if (resObj && resObj._id) {
      const resMsg = SetRes.successRes(resObj);
      callback(resMsg);
    } else {
      const uf = SetRes.updateFailed();
      callback(uf);
    }
  }).catch((err) => {
    logger.error('Unknown Error in daos/EuUserAuthsDaos.js.js at eUserUpdateByEId: ' + err);
    const errMsg = SetRes.unKnownErr({});
    callback(errMsg);
  });
}

const insertAdrsData = (data, callback) => {
  bEuAdrs.insertMany(data).then((resObj) => {
    if (resObj) {
      const result = SetRes.successRes(resObj);
      callback(result);
    } else {
      const uf = SetRes.updateFailed({});
      callback(uf);
    }
  }).catch((error) => {
    logger.error('Un-known Error in daos/B2bEndUsersDaos.js, at proDelete:' + error);
    const result = SetRes.unKnownErr({});
    callback(result);
  });
}

const postB2bCnsltntDelete = (query, callback) => {  
  B2BEndUsers.findOneAndDelete(query).then((resObj) => {
    if (resObj && resObj._id) {
      const result = SetRes.successRes(resObj);
      callback(result);
    } else {
      const nf = SetRes.noData({});
      callback(nf);
    }
  }).catch((error) => {
    logger.error('Un-known Error in daos/B2bEndUsersDaos.js, at postB2bCnsltntDelete:' + error);
    const result = SetRes.unKnownErr({});
    callback(result);
  });
}

const getCommonListData = (schema, query, callback) => {  
  schema.find(query).then((resObj) => {
    if (resObj && resObj.length) {
      const result = SetRes.successRes(resObj);
      callback(result);
    } else {
      const nf = SetRes.noData([]);
      callback(nf);
    }
  }).catch((error) => {
    logger.error('Un-known Error in daos/B2bEndUsersDaos.js, at getCommonListData:' + error);
    const result = SetRes.unKnownErr([]);
    callback(result);
  });
}

const getCommonViewData = (schema, query, callback) => {  
  schema.findOne(query).then((resObj) => {
    if (resObj && resObj._id) {
      const result = SetRes.successRes(resObj);
      callback(result);
    } else {
      const nf = SetRes.noData({});
      callback(nf);
    }
  }).catch((error) => {
    logger.error('Un-known Error in daos/B2bEndUsersDaos.js, at getCommonViewData:' + error);
    const result = SetRes.unKnownErr({});
    callback(result);
  });
}

 const commonUpdateData = (schema, query, updateObj, callback) => {
  schema.findOneAndUpdate(query, { $set: updateObj }, { new: true }).then((resObj) => {
    if (resObj && resObj._id) {
      const result = SetRes.successRes(resObj);
      callback(result);
    } else {
      const nf = SetRes.noData({});
      callback(nf);
    }
  }).catch((error) => {
    logger.error('Un-known Error in daos/B2bEndUsersDaos.js, at commonUpdateData:' + error);
    const result = SetRes.unKnownErr({});
    callback(result);
  });
 }

module.exports = {
  getB2bCnsltntsList, getB2bCnsltntData, deleteEndUserSsn, commonCreateFunc, getB2bConsultantViewAgg, postB2bCnsltntUpdate, proDelete, eUserUpdateByEId, insertAdrsData, 
  postB2bCnsltntDelete, getCommonListData, getCommonViewData, commonUpdateData
};

const cnsltntsTotalCount = (query, resObj, callback) => {
  let resultObj = { consultantsListCount: resObj.length, consultantsList: resObj };
  B2BEndUsers.countDocuments(query).then((resultCount) => {
    if (resultCount) {
      resultObj = { consultantsListCount: resultCount, consultantsList: resObj };
      const result = SetRes.successRes(resultObj);
      callback(result);
    } else {
      const result = SetRes.successRes(resultObj);
      callback(result);
    }
  }).catch((error) => {
    logger.error('Un-known Error in daos/B2bEndUsersDaos.js, at cnsltntsTotalCount:' + error);
    const result = SetRes.successRes(resultObj);
    callback(result);
  });
}
