/**
 * Copyright (C) SkillworksIT Solutions Pvt Ltd - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skillworks IT <contact@skillworksit.com>, Aug 2024
 */

const B2BEndUsers = require('../schemas/B2BEndUsers');
const B2BEndUsersSsns = require('../schemas/B2BEndUsersSsns');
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
const eiArr = [b2bEUsersAm, b2bEUsersAz, b2bEUsersBm, b2bEUsersBz, b2bEUsersC, b2bEUsersD, b2bEUsersE, b2bEUsersF, b2bEUsersG, b2bEUsersH, b2bEUsersIquvxyz, b2bEUsersJm, b2bEUsersJz, b2bEUsersKm, b2bEUsersKz, b2bEUsersL, b2bEUsersMm, b2bEUsersMz, b2bEUsersNo, b2bEUsersP, b2bEUsersR, b2bEUsersSm, b2bEUsersSz, b2bEUsersT, b2bEUsersW, b2bEUsersNum];
const SetRes = require('../SetRes');
const logger = require('../lib/logger');
const B2BEuLeads = require('../schemas/B2BEuLeads');
const B2BEuLeadsStsLcs = require('../schemas/B2BEuLeadsStsLcs');
const B2BEuLeadsClsd = require('../schemas/B2BEuLeadsClsd');

const getB2bLeadsList = (query, body, callback) => {
  const { pgNum, limit } = body;
  let resultObj = { leadsListCount: 0, leadsList: [] };
  B2BEuLeads.find(query).skip((pgNum - 1) * limit).limit(limit).sort({ uDtStr: -1 }).then((resObj) => {
    if (resObj && resObj.length > 0) {
      leadsTotalCount(query, resObj, callback);
    } else {
      const noData = SetRes.noData(resultObj);
      callback(noData);
    }
  }).catch((error) => {
    logger.error('Un-known Error in daos/B2bEuLeadsDaos.js, at getB2bLeadsList:' + error);
    const err = SetRes.unKnownErr(resultObj);
    callback(err);
  });
}

const leadsAggregateQuery = (query, callback) => {
  B2BEuLeads.aggregate(query).then((resObj) => {
    if (resObj && resObj.length > 0) {
      const result = SetRes.successRes(resObj);
      callback(result);
    } else {
      const noData = SetRes.noData([]);
      callback(noData);
    }
  }).catch((error) => {
    logger.error('Un-known Error in daos/B2bEuLeadsDaos.js, at leadsAggregateQuery:' + error);
    const err = SetRes.unKnownErr([]);
    callback(err);
  });
}

const putB2bLeadUpdate = (query, updateObj, callback) => {
  B2BEuLeads.findOneAndUpdate(query, updateObj, { new: true }).then((resObj) => {
    if (resObj && resObj._id) {
      const result = SetRes.successRes(resObj);
      callback(result);
    } else {
      const uf = SetRes.updateFailed({});
      callback(uf);
    }
  }).catch((error) => {
    logger.error('Un-known Error in daos/B2bEuLeadsDaos.js, at putB2bLeadUpdate:' + error);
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
    logger.error('Unknown Error in daos/B2bEuLeadsDaos.js.js at eUserUpdateByEId: ' + err);
    const errMsg = SetRes.unKnownErr({});
    callback(errMsg);
  });
}

const deleteB2bLeadSsns = (query, callback) => {
  B2BEndUsersSsns.deleteMany(query).then((resObj) => {
    if (resObj) {
      const result = SetRes.successRes(resObj);
      callback(result);
    } else {
      const uf = SetRes.deleteFailed([]);
      callback(uf);
    }
  }).catch((error) => {
    logger.error('Un-known Error in daos/B2bEuLeadsDaos.js, at deleteB2bLeadSsns:' + error);
    const result = SetRes.unKnownErr([]);
    callback(result);
  });
}

const getLeadsList = (query, callback) => {
  B2BEuLeads.find(query).then((resObj) => {
    if (resObj && resObj.length > 0) {
      const result = SetRes.successRes(resObj);
      callback(result);
    } else {
      const noData = SetRes.noData([]);
      callback(noData);
    }
  }).catch((error) => {
    logger.error('Un-known Error in daos/B2bEuLeadsDaos.js, at getLeadsList:' + error);
    const err = SetRes.unKnownErr([]);
    callback(err);
  });
}

const getB2bEuLeadView = (query, callback) => {
  B2BEuLeads.findOne(query).then((resObj) => {
    if (resObj && resObj._id) {
      const result = SetRes.successRes(resObj);
      callback(result);
    } else {
      const noData = SetRes.noData({});
      callback(noData);
    }
  }).catch((error) => {
    logger.error('Un-known Error in daos/B2bEuLeadsDaos.js, at getB2bEuLeadView:' + error);
    const err = SetRes.unKnownErr({});
    callback(err);
  });
}

const getB2bEuLeadClsdView = (query, callback) => {
  B2BEuLeadsClsd.findOne(query).then((resObj) => {
    if (resObj && resObj._id) {
      const result = SetRes.successRes(resObj);
      callback(result);
    } else {
      const noData = SetRes.noData({});
      callback(noData);
    }
  }).catch((error) => {
    logger.error('Un-known Error in daos/B2bEuLeadsDaos.js, at getB2bEuLeadClsdView:' + error);
    const err = SetRes.unKnownErr({});
    callback(err);
  });
}

const getB2bEuLeadHistoryList = (query, callback) => {
  B2BEuLeadsStsLcs.find(query).sort({cDtStr: -1 }).then((resObj) => {
    if (resObj && resObj.length > 0) {
      const result = SetRes.successRes(resObj);
      callback(result);
    } else {
      const noData = SetRes.noData([]);
      callback(noData);
    }
  }).catch((error) => {
    logger.error('Un-known Error in daos/B2bEuLeadsDaos.js, at getB2bEuLeadHistoryList:' + error);
    const err = SetRes.unKnownErr([]);
    callback(err);
  });
}

const putB2bprofileLeadUpdate = (query, updateObj,  callback) => {
  B2BEuLeads.updateMany(query, updateObj, { new: true }).then((resObj) => {       
    if (resObj && resObj.length > 0) {
      const result = SetRes.successRes(resObj);
      callback(result);
    } else {
      const noData = SetRes.noData([]);
      callback(noData);
    }
  }
  ).catch((error) => {
    logger.error('Un-known Error in daos/B2bEuLeadsDaos.js, at putB2bprofileLeadUpdate:' + error);
    const err = SetRes.unKnownErr([]);
    callback(err);
  });
}

module.exports = {
  getB2bLeadsList, leadsAggregateQuery, putB2bLeadUpdate, eUserUpdateByEId, deleteB2bLeadSsns, getLeadsList,
  getB2bEuLeadView, getB2bEuLeadHistoryList, getB2bEuLeadClsdView, putB2bprofileLeadUpdate
};

const leadsTotalCount = (query, resObj, callback) => {
  let resultObj = { leadsListCount: resObj.length, leadsList: resObj };
  B2BEuLeads.countDocuments(query).then((resultCount) => {
    if (resultCount) {
      resultObj = { leadsListCount: resultCount, leadsList: resObj };
      const result = SetRes.successRes(resultObj);
      callback(result);
    } else {
      const result = SetRes.successRes(resultObj);
      callback(result);
    }
  }).catch((error) => {
    logger.error('Un-known Error in daos/B2bEuSubmsnsDaos.js, at leadsTotalCount:' + error);
    const result = SetRes.successRes(resultObj);
    callback(result);
  });
}
