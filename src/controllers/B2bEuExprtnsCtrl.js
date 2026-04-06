/**
 * Copyright (C) SkillworksIT Solutions Pvt Ltd - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by SkillworksIT <contact@skillworksit.com>, Aug 2024
 */

var cron = require('node-cron');

const util = require('../lib/util');
const tokens = require('../tokens');
// const SetRes = require('../SetRes');
const bEuExprSrvc = require('../services/B2bEuExprtnsSrvc');
const bEuCv = require('./apiVldns/B2bEndUsersCtrlVldns');
const bEuECv = require('./apiVldns/B2bEuExprtnsCtrlVldns');

// --- Begin: CronJob for Monthly once
cron.schedule('0 0 1 * *', () => {
  bEuExprSrvc.getExpData('Monthly');
});

// --- Begin: CronJob for Weekly Once
cron.schedule('0 0 * * 0', () => {
  bEuExprSrvc.getExpData('Weekly');
});

// --- Begin: CronJob for Daily
cron.schedule('0 0 * * *', () => {
  bEuExprSrvc.getExpData('Daily');
});


const getB2bEuExpirationsList = (req, res) => {
  const vds = bEuECv.euExpListVldn(req);
  if (vds.flag) {
    tokens.refreshToken(req.headers.ctpb2batoken, res, (tData) => {
      const tv = bEuCv.tokenVldn(tData);
      if (tv.flag) {
        bEuExprSrvc.getB2bEuExpirationsList(req.body, tData.tokenData, (resObj) => {
          const apiRes = { ...resObj, userObj: tData?.data };
          util.sendApiRes(res, apiRes);
        });
      } else util.sendApiRes(res, tv.result);
    });
  } else util.sendApiRes(res, vds.result);
}

const putB2bEuExpirationUpdate = (req, res) => {
  const vds = bEuECv.euExprtnUpdateVldn(req);
  if (vds.flag) {
    tokens.refreshToken(req.headers.ctpb2batoken, res, (tData) => {
      const tv = bEuCv.tokenVldn(tData);
      if (tv.flag) {
        bEuExprSrvc.putB2bEuExpirationUpdate(req.body, req.params.recordId, tData.tokenData, (resObj) => {
          const apiRes = { ...resObj, userObj: tData?.data };
          util.sendApiRes(res, apiRes);
        });
      } else util.sendApiRes(res, tv.result);
    });
  } else util.sendApiRes(res, vds.result);
}

const putB2bEuExpirationVrfctnUpdate = (req, res) => {
  const vds = bEuECv.euExprtnVrfctnUpdateVldn(req);
  if (vds.flag) {
    tokens.refreshToken(req.headers.ctpb2batoken, res, (tData) => {
      const tv = bEuCv.tokenVldn(tData);
      if (tv.flag) {
        bEuExprSrvc.putB2bEuExpirationVrfctnUpdate(req.params.recordId, tData.tokenData, (resObj) => {
          const apiRes = { ...resObj, userObj: tData?.data };
          util.sendApiRes(res, apiRes);
        });
      } else util.sendApiRes(res, tv.result);
    });
  } else util.sendApiRes(res, vds.result);
}

const getB2bEuExprtnsListByUser = (req, res) => {
  const vds = bEuECv.euExprtnListByUserVldn(req);
  if (vds.flag) {
    tokens.refreshToken(req.headers.ctpb2batoken, res, (tData) => {
      const tv = bEuCv.tokenVldn(tData);
      if (tv.flag) {
        bEuExprSrvc.getB2bEuExprtnsListByUser(req.body, tData.tokenData, (resObj) => {
          const apiRes = { ...resObj, userObj: tData?.data };
          util.sendApiRes(res, apiRes);
        });
      } else util.sendApiRes(res, tv.result);
    });
  } else util.sendApiRes(res, vds.result);
}

const getB2bEuExprtnsIdsList = (req, res) => {
  const vds = bEuECv.euExpIdsListVldn(req);
  if (vds.flag) {
    tokens.refreshToken(req.headers.ctpb2batoken, res, (tData) => {
      const tv = bEuCv.tokenVldn(tData);
      if (tv.flag) {
        bEuExprSrvc.getB2bEuExprtnsIdsList(req.body, tData.tokenData, (resObj) => {
          const apiRes = { ...resObj, userObj: tData?.data };
          util.sendApiRes(res, apiRes);
        });
      } else util.sendApiRes(res, tv.result);
    });
  } else util.sendApiRes(res, vds.result);
}

module.exports = {
  getB2bEuExpirationsList, putB2bEuExpirationUpdate, putB2bEuExpirationVrfctnUpdate, getB2bEuExprtnsListByUser, getB2bEuExprtnsIdsList
};
