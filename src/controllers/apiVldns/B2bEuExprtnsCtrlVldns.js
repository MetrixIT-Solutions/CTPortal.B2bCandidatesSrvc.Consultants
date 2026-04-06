/**
 * Copyright (C) SkillworksIT Solutions Pvt Ltd - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by SkillworksIT <contact@skillworksit.com>, Aug 2024
 */

const sRes = require('../../SetRes');

const euExpListVldn = (req) => {
  const reqBody = req.body;
  if (!req.headers.ctpb2batoken) {
    const te = sRes.tokenRequired();
    return { flag: false, result: te };
  } else {
    if (!reqBody.pgNum || !reqBody.limit || !reqBody.type) {
      const ad = sRes.mandatory();
      return { flag: false, result: ad };
    } else {
      return { flag: true };
    }
  }
}

const euExprtnUpdateVldn = (req) => {
  const reqBody = req.body;
  if (!req.headers.ctpb2batoken) {
    const te = sRes.tokenRequired();
    return { flag: false, result: te };
  } else {
    if (!req.params.recordId || !reqBody.newObj || !reqBody.oldObj) {
      const ad = sRes.mandatory();
      return { flag: false, result: ad };
    } else {
      return { flag: true };
    }
  }
}

const euExprtnVrfctnUpdateVldn = (req) => {
  const reqBody = req.body;
  if (!req.headers.ctpb2batoken) {
    const te = sRes.tokenRequired();
    return { flag: false, result: te };
  } else {
    if (!req.params.recordId) {
      const ad = sRes.mandatory();
      return { flag: false, result: ad };
    } else {
      return { flag: true };
    }
  }
}

const euExprtnListByUserVldn = (req) => {
  const reqBody = req.body;
  if (!req.headers.ctpb2batoken) {
    const te = sRes.tokenRequired();
    return { flag: false, result: te };
  } else {
    if (!reqBody.uid) {
      const ad = sRes.mandatory();
      return { flag: false, result: ad };
    } else {
      return { flag: true };
    }
  }
}

const euExpIdsListVldn = (req) => {
  const reqBody = req.body;
  if (!req.headers.ctpb2batoken) {
    const te = sRes.tokenRequired();
    return { flag: false, result: te };
  } else {
    if (!reqBody.uid || !reqBody.pgNum || !reqBody.limit) {
      const ad = sRes.mandatory();
      return { flag: false, result: ad };
    } else {
      return { flag: true };
    }
  }
}

module.exports = {
  euExpListVldn, euExprtnUpdateVldn, euExprtnVrfctnUpdateVldn, euExprtnListByUserVldn, euExpIdsListVldn
};
