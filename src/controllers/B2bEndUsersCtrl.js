/**
 * Copyright (C) SkillworksIT Solutions Pvt Ltd - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by SkillworksIT <contact@skillworksit.com>, Aug 2024
 */

const util = require('../lib/util');
const tokens = require('../tokens');
const SetRes = require('../SetRes');
const bEuSrvc = require('../services/B2bEndUsersSrvc');
const bEuCv = require('./apiVldns/B2bEndUsersCtrlVldns');

const apiServerStatus = (req, res) => {
  const resObj = SetRes.apiServerStatus();
  util.sendApiRes(res, resObj);
}

const getB2bCnsltntsList = (req, res) => {
  const vds = bEuCv.listVldn(req);
  if (vds.flag) {
    tokens.refreshToken(req.headers.ctpb2batoken, res, (tData) => {
      const tv = bEuCv.tokenVldn(tData);
      if (tv.flag) {
        bEuSrvc.getB2bCnsltntsList(req.body, tData.tokenData, (resObj) => {
          const apiRes = {...resObj, userObj: tData?.data};
          util.sendApiRes(res, apiRes);
        });
      } else util.sendApiRes(res, tv.result);
    });
  } else util.sendApiRes(res, vds.result);
}

const postB2bInviteCnsltnt = (req, res) => {
  const vds = bEuCv.inviteCnsltntVldn(req);
  if (vds.flag) {
    tokens.refreshToken(req.headers.ctpb2batoken, res, (tData) => {
      const tv = bEuCv.tokenVldn(tData);
      if (tv.flag) {
        const devInfo = JSON.parse(req.headers.ctpb2bua);
        bEuSrvc.postB2bInviteCnsltnt(req.body, devInfo, tData.tokenData, (resObj) => {
          const apiRes = {...resObj, userObj: tData?.data};
          util.sendApiRes(res, apiRes);
        });
      } else util.sendApiRes(res, tv.result);
    });
  } else util.sendApiRes(res, vds.result);
}

const getB2bConsultantView = (req, res) => {
  const vds = bEuCv.viewVldn(req);
  if (vds.flag) {
    tokens.refreshToken(req.headers.ctpb2batoken, res, (tData) => {
      const tv = bEuCv.tokenVldn(tData);
      if (tv.flag) {
        bEuSrvc.getB2bConsultantView(req, tData.tokenData, (resObj) => {
          const apiRes = {...resObj, userObj: tData?.data};
          util.sendApiRes(res, apiRes);
        });
      } else util.sendApiRes(res, tv.result);
    });
  } else util.sendApiRes(res, vds.result);
}


const postB2bCnsltntDelete = (req, res) => {
  const vds = bEuCv.postB2bCnsltntDelete(req);  
  if (vds.flag) {
    tokens.refreshToken(req.headers.ctpb2batoken, res, (tData) => {
      const tv = bEuCv.tokenVldn(tData);
      if (tv.flag) {
        bEuSrvc.postB2bCnsltntDelete(req.params.recordId, req.body, tData, (resObj) => {
          const apiRes = {...resObj, userObj: tData?.data};
          util.sendApiRes(res, apiRes);
        });
      } else util.sendApiRes(res, tv.result);
    });
  } else util.sendApiRes(res, vds.result);
}

const postB2bCnsltntResetPwdLink = (req, res) => {
  const vds = bEuCv.inviteCnsltntPwdVldt(req);
  if (vds.flag) {
    const deviceInfo = JSON.parse(req.headers.ctpb2bua);
    tokens.refreshToken(req.headers.ctpb2batoken, res, (tData) => {
      const tv = bEuCv.tokenVldn(tData);
      if (tv.flag) {
        bEuSrvc.postB2bCnsltntResetPwdLink(deviceInfo, req.params.recordId, req.body, tData.tokenData, (resObj) => {
          const apiRes = {...resObj, userObj: tData?.data};
          util.sendApiRes(res, apiRes);
        });
      } else util.sendApiRes(res, tv.result);
    });
  } else util.sendApiRes(res, vds.result);
}

const postB2bCnsltntStatusUpdate = (req, res) => {
  const vds = bEuCv.postB2bCnstsStatusUpdate(req);
  if (vds.flag) {
    tokens.refreshToken(req.headers.ctpb2batoken, res, (tData) => {
      const tv = bEuCv.tokenVldn(tData);
      if (tv.flag) {
        bEuSrvc.postB2bCnsltntStatusUpdate(req.params.recordId, req.body, tData.tokenData, (resObj) => {
          const apiRes = {...resObj, userObj: tData?.data};
          util.sendApiRes(res, apiRes);
        });
      } else util.sendApiRes(res, tv.result);
    });
  } else util.sendApiRes(res, vds.result);
}

const postB2bCnsltntPasswordUpdate = (req, res) => {
  const vds = bEuCv.putB2BCnstsPwsdChange(req);  
  if (vds.flag) {
    tokens.refreshToken(req.headers.ctpb2batoken, res, (tData) => {
      const tv = bEuCv.tokenVldn(tData);
      if (tv.flag) {
        bEuSrvc.putB2BCnstsPwsdChange(req.body, tData.tokenData, (resObj) => {
          const apiRes = {...resObj, userObj: tData?.data};
          util.sendApiRes(res, apiRes);
        });
      } else util.sendApiRes(res, tv.result);
    });
  } else util.sendApiRes(res, vds.result);
}

const postB2bEuInviteInfo = (req, res) => {
  const vds = bEuCv.euInvInfoVldn(req);  
  if (vds.flag) {
    tokens.refreshToken(req.headers.ctpb2batoken, res, (tData) => {
      const tv = bEuCv.tokenVldn(tData);
      if (tv.flag) {
        bEuSrvc.postB2bEuInviteInfo(req.body, tData.tokenData, (resObj) => {
          const apiRes = {...resObj, userObj: tData?.data};
          util.sendApiRes(res, apiRes);
        });
      } else util.sendApiRes(res, tv.result);
    });
  } else util.sendApiRes(res, vds.result);
}

module.exports = {
  apiServerStatus, getB2bCnsltntsList, postB2bInviteCnsltnt, getB2bConsultantView, postB2bCnsltntDelete, postB2bCnsltntResetPwdLink, postB2bCnsltntStatusUpdate,
  postB2bCnsltntPasswordUpdate, postB2bEuInviteInfo
};
