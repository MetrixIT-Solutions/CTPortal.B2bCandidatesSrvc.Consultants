/**
 * Copyright (C) SkillworksIT Solutions Pvt Ltd - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by SkillworksIT <contact@skillworksit.com>, Aug 2024
 */

const sRes = require('../../SetRes');

const tokenVldn = (tData) => {
  if (!tData) {
    const result = sRes.tokenInvalid();
    return { flag: false, result };
  } else if (tData.isExpired) {
    const result = sRes.tokenExpired();
    return { flag: false, result };
  } else if (!tData.tokenData) {
    const result = sRes.tokenSsnErr();
    return { flag: false, result };
  } else {
    return { flag: true, result: tData.tokenData };
  }
}

const listVldn = (req) => {
  const reqBody = req.body;
  if (!req.headers.ctpb2batoken) {
    const te = sRes.tokenRequired();
    return { flag: false, result: te };
  } else if (!reqBody.pgNum || !reqBody.limit) {
    const mn = sRes.mandatory();
    return { flag: false, result: mn };
  } else {
    return { flag: true };
  }
}

const inviteCnsltntVldn = (req) => {
  const reqBody = req.body;
  if (!req.headers.ctpb2batoken) {
    const te = sRes.tokenRequired();
    return { flag: false, result: te };
  } else if(!req.headers.ctpb2bua) {
    const te = sRes.headersRequired();
    return { flag: false, result: te };
  } else {
    const devInfo = JSON.parse(req.headers.ctpb2bua);
    if(!devInfo.ip) {
      const te = sRes.headersRequired();
      return { flag: false, result: te };
    } else if (!reqBody.emID) {
      const mn = sRes.mandatory();
      return { flag: false, result: mn };
    } else {
      return { flag: true };
    }
  }
}

const viewVldn = (req) => {
  const recordid = req.params.recordid;
  if (!req.headers.ctpb2batoken) {
    const te = sRes.tokenRequired();
    return { flag: false, result: te };
  } else if (!recordid) {
    const mn = sRes.mandatory();
    return { flag: false, result: mn };
  } else {
    return { flag: true };
  }
}

const inviteCnsltntPwdVldt = (req) => {
  const reqBody = req.body;
  if (!req.headers.ctpb2batoken) {
    const te = sRes.tokenRequired();
    return { flag: false, result: te };
  } else if (!req.headers.ctpb2bua) {
    const he = sRes.headersRequired();
    return { flag: false, result: he };
  } else {
    const deviceInfo = JSON.parse(req.headers.ctpb2bua);
    if (!req.params.recordId && !reqBody.emID) {
      const ad = sRes.mandatory();
      return { flag: false, result: ad };
    } else if(!deviceInfo?.ip) {
      const he = sRes.headersRequired();
      return { flag: false, result: he };
    } else {
      return { flag: true };
    }
  }
}

const postB2bCnstsStatusUpdate = (req, res) => {
  const reqBody = req.body;
  if (!req.headers.ctpb2batoken) {
    const te = sRes.tokenRequired();
    return { flag: false, result: te };
  } else {
    if (!req.params.recordId && !reqBody.status) {
      const ad = sRes.mandatory();
      return { flag: false, result: ad };
    } else {
      return { flag: true };
    }
  }
}

const postB2bCnsltntDelete = (req) => {
  const reqBody = req.body;
  if (!req.headers.ctpb2batoken) {
    const te = sRes.tokenRequired();
    return { flag: false, result: te };
  } else {
    if (!req.params.recordId && !reqBody.userId && !reqBody.myPrimary) {
      const ad = sRes.mandatory();
      return { flag: false, result: ad };
    } else {
      return { flag: true };
    }
  }
}

const putB2BCnstsPwsdChange = (req) => {
  const reqBody = req.body;
  if (!req.headers.ctpb2batoken) {
    const te = sRes.tokenRequired();
    return { flag: false, result: te };
  } else {
    if (!reqBody.recordid || !reqBody.password){
      const ad = sRes.mandatory();
      return { flag: false, result: ad };
    } else {
      return { flag: true };
    }
  }
}

const euInvInfoVldn = (req) => {
  const reqBody = req.body;
  if (!req.headers.ctpb2batoken) {
    const te = sRes.tokenRequired();
    return { flag: false, result: te };
  } else {
    if (!reqBody.euInv || !reqBody.euInvAdrs || !reqBody.euInvCerts || !reqBody.euInvEds  || !reqBody.euInvWAuth || !reqBody.euInvWExp){
      const ad = sRes.mandatory();
      return { flag: false, result: ad };
    } else {
      return { flag: true };
    }
  }
}

module.exports = {
  tokenVldn, listVldn, inviteCnsltntVldn, viewVldn, inviteCnsltntPwdVldt, postB2bCnstsStatusUpdate,
  postB2bCnsltntDelete, putB2BCnstsPwsdChange, euInvInfoVldn
};
