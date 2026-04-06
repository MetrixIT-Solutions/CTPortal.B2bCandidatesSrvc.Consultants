
/**
 * Copyright (C) SkillworksIT Solutions Pvt Ltd - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by SkillworksIT <contact@skillworksit.com>, Aug 2024
 */

const SetRes = require('../SetRes');
const B2BEuLeads = require('../schemas/B2BEuLeads');
const B2BEndUsersAdrs = require('../schemas/B2BEndUsersAdrs');
const logger = require('../lib/logger');
const util = require('../lib/util');

const getB2bLeadData = (req, res) => {
  const query = { delFlag: false, _id: req.params.recordId }
  B2BEuLeads.findOne(query).then((resObj) => {
    if (resObj && resObj._id) {
      const sr = SetRes.successRes(resObj)
      util.sendApiRes(res, sr);
    } else {
      util.sendApiRes(res, {});
    }
  }).catch((error) => {
    logger.error('Un-known Error in daos/B2bEuLeadsDaos.js, at getB2bEuLeadView:' + error);
    util.sendApiRes(res, {});
  });
}

const getLeadsData = (req, res) => {
  const query = { delFlag: false };
  B2BEuLeads.find(query, {euUser: 1}).sort({ cDtStr: -1 }).then((resObj) => {
    if (resObj && resObj.length > 0) {
      getLeadData(0, query, resObj, [], (resObj1) => {
        util.sendApiRes(res, resObj1);
      });
    } else {
      util.sendApiRes(res, resObj);
    }
  }).catch((error) => {
    logger.error('Un-known Error in daos/B2bEuSubmsnsDaos.js, at getSumissListData:' + error);
    const err = SetRes.unKnownErr([]);
    util.sendApiRes(res, err);
  });
}
const setLeadsSearch = (req, res) => {
  const query = { delFlag: false };
  B2BEuLeads.find(query, {visaStatus: 1, euName: 1, euMobCcNum: 1, euEmID: 1, primSkills: 1, state: 1, sCode: 1, resState: 1, resScode: 1,
    jobTitle: 1, certificates:  1, mVisaStatus: 1, mEmail: 1, mMobNum: 1, mCurrClient: 1, mPrevClient: 1, mJobTitle: 1})
  .sort({ cDtStr: -1 }).then((resObj) => {
    if (resObj && resObj.length > 0) {
      setLeadSrchMrktData(0, resObj, [], (resObj1) => {
        util.sendApiRes(res, resObj1);
      });
    } else {
      util.sendApiRes(res, resObj);
    }
  }).catch((error) => {
    logger.error('Un-known Error in daos/B2bEuSubmsnsDaos.js, at getSumissListData:' + error);
    const err = SetRes.unKnownErr([]);
    util.sendApiRes(res, err);
  });
}

module.exports = {
  getB2bLeadData, getLeadsData, setLeadsSearch
}

const getLeadData = (i, query, leadData, resData, callback) => {
  if (i < leadData.length) {
    const cnstltId = leadData[i].euUser;
    getAdressData(cnstltId, (resObj) => {
      if (resObj.length) {
        const q = { ...query, _id: leadData[i]._id };
        const upObj = updateData(resObj);
        B2BEuLeads.findOneAndUpdate(q, upObj, { new: true }).then((resObj1) => {
          if (resObj1 && resObj1._id) {
            logger.error(i, 'succ');
            resData.push(upObj);
            getLeadData(i + 1, query, leadData, resData, callback);
          } else {
            logger.error(i, 'fail');
            getLeadData(i + 1, query, leadData, resData, callback);
          }
        }).catch((error) => {
          logger.error(i, 'fail');
          getLeadData(i + 1, query, leadData, resData, callback);
          logger.error('Un-known Error in daos/B2bEuSubmsnsDaos.js, at putEuSubmsnUpdate:' + error);
        })
      }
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

const getAdressData = (cnstltId, callback) => {
  const query = { delFlag: false, uid: cnstltId };
  B2BEndUsersAdrs.find(query, {city: 1, cityCode: 1, adrsType: 1}).sort({ cDtStr: -1 }).then((resObj) => {
    if (resObj && resObj.length > 0) {
      callback(resObj);
    } else {
      callback([])
    }
  }).catch((error) => {
    logger.error('Un-known Error in daos/B2bEuSubmsnsDaos.js, at getSumissListData:' + error);
    callback([]);
  });
}

const updateData = (data) => {
  const usaAdrs = data && data?.length > 0 ? data.find(item => item.adrsType == 'USA RES') : {};
  const nAdrs = data && data?.length > 0 ? data.find(item => item.adrsType == 'USA ID') : {};
  const city =  nAdrs && nAdrs.city ? nAdrs.city : usaAdrs && usaAdrs.city ? usaAdrs.city : '';
  const cityCode = nAdrs && nAdrs.cityCode ? nAdrs.cityCode : usaAdrs && usaAdrs.cityCode ? usaAdrs.cityCode  : '';
  const resCity = usaAdrs && usaAdrs.city ? usaAdrs.city : '';
  const resCitycode =  usaAdrs && usaAdrs.cityCode ? usaAdrs.cityCode : '';
  return {
    city, cityCode, resCity, resCitycode
  }
}

const setLeadSrchMrktData = (i, leadData, resData, callback) => {
  if (i < leadData.length) {
    const q = { _id: leadData[i]._id, delFlag: false };
    const certificates = leadData[i]?.certificates?.length ? leadData[i].certificates.toString() : '';
    const name = leadData[i]?.euName ? leadData[i].euName + '<#$>' : '<#$>', euMobCcNum = leadData[i]?.euMobCcNum ? leadData[i].euMobCcNum + '<#$>' : '<#$>', euEmID = leadData[i]?.euEmID ? leadData[i].euEmID + '<#$>' : '<#$>';
    const visaStatus = leadData[i]?.visaStatus ? leadData[i].visaStatus + '<#$>' : '<#$>', primSkills = leadData[i]?.primSkills ? leadData[i].primSkills + '<#$>' : '<#$>', state = leadData[i]?.state ? leadData[i].state + '<#$>' : '<#$>';
    const sCode = leadData[i]?.sCode ? leadData[i].sCode + '<#$>' : '<#$>', resState = leadData[i]?.resState ? leadData[i].resState + '<#$>' : '<#$>', resScode = leadData[i]?.resScode ? leadData[i].resScode + '<#$>' : '<#$>', jobTitle = leadData[i]?.jobTitle ? leadData[i].jobTitle + '<#$>' : '<#$>';
    const searchStr = name + euMobCcNum + euEmID + visaStatus + primSkills + state + sCode + resState + resScode + jobTitle + certificates;

    const mVisaStatus = leadData[i]?.mVisaStatus ? leadData[i].mVisaStatus + '<#$>' : '<#$>', mMobNum = leadData[i]?.mMobNum  ? leadData[i].mMobNum + '<#$>' : '<#$>', mEmail = leadData[i]?.mEmail ? leadData[i].mEmail + '<#$>' : '<#$>';
    const mJobTitle = leadData[i]?.mJobTitle ? leadData[i].mJobTitle + '<#$>' : '<#$>', mCurrClient = leadData[i]?.mCurrClient ? leadData[i].mCurrClient + '<#$>' : '<#$>', mPrevClient = leadData[i]?.mPrevClient ? leadData[i].mPrevClient : '';
    const mSearchStr = name + mVisaStatus + mMobNum + mEmail + mJobTitle + mCurrClient + mPrevClient;
    const upObj = {searchStr, mSearchStr};

    B2BEuLeads.findOneAndUpdate(q, {$set: upObj}, { new: true }).then((resObj1) => {
      if (resObj1 && resObj1._id) {
        resData.push({_id: leadData[i]._id, ...upObj});
        setLeadSrchMrktData(i + 1, leadData, resData, callback);
      } else {
        logger.error('Lead Failed: ' + leadData[i]._id);
        setLeadSrchMrktData(i + 1, leadData, resData, callback);
      }
    }).catch((error) => {
      logger.error('Lead Failed: ' + leadData[i]._id);
      setLeadSrchMrktData(i + 1, leadData, resData, callback);
      logger.error('Un-known Error in daos/B2bEuSubmsnsDaos.js, at putEuSubmsnUpdate:' + error);
    });
  } else {
    const re = SetRes.successRes({resData, leadData});
    callback(re);
  }
}
