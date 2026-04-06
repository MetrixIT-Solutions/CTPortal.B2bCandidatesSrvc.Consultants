/**
 * Copyright (C) SkillworksIT Solutions Pvt Ltd - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by SkillworksIT <contact@skillworksit.com>, Aug 2024
 */

const util = require('../lib/util');
const tokens = require('../tokens');
const bEuLeadsSrvc = require('../services/B2bEuLeadsSrvc');
const bEuLeadsCv = require('./apiVldns/B2bEuLeadsCtrlVldns');
const SetRes = require('../SetRes');

const getB2bEuLeadsList = (req, res) => {
  const vds = bEuLeadsCv.listVldn(req);
  if (vds.flag) {
    tokens.refreshToken(req.headers.ctpb2batoken, res, (tData) => {
      const tv = bEuLeadsCv.tokenVldn(tData);
      if (tv.flag) {
        bEuLeadsSrvc.getB2bEuLeadsList(req.body, tData.tokenData, (resObj) => {
          const apiRes = {...resObj, userObj: tData?.data};
          util.sendApiRes(res, apiRes);
        });
      } else util.sendApiRes(res, tv.result);
    });
  } else util.sendApiRes(res, vds.result);
}

const putB2bEuLeadStatusUpdate = (req, res) => {
  const vds = bEuLeadsCv.statusVldn(req);
  if (vds.flag) {
    tokens.refreshToken(req.headers.ctpb2batoken, res, (tData) => {
      const tv = bEuLeadsCv.tokenVldn(tData);
      if (tv.flag) {
        bEuLeadsSrvc.putB2bEuLeadStatusUpdate(req, tData, (resObj) => {
          const apiRes = {...resObj, userObj: tData?.data};
          util.sendApiRes(res, apiRes);
        });
      } else util.sendApiRes(res, tv.result);
    });
  } else util.sendApiRes(res, vds.result);
}

const getB2bEuSubLeadsList = (req, res) => {
  if (req.headers.ctpb2batoken) {
    tokens.refreshToken(req.headers.ctpb2batoken, res, (tData) => {
      const tv = bEuLeadsCv.tokenVldn(tData);
      if (tv.flag) {
        bEuLeadsSrvc.getB2bEuSubLeadsList(req.body, tData.tokenData, (resObj) => {
          const apiRes = {...resObj, userObj: tData?.data};
          util.sendApiRes(res, apiRes);
        });
      } else util.sendApiRes(res, tv.result);
    });
  } else util.sendApiRes(res, SetRes.tokenRequired());
}

const getB2bEuLeadView = (req, res) => {
  const vds = bEuLeadsCv.viewVldn(req);
  if (vds.flag) {
    tokens.refreshToken(req.headers.ctpb2batoken, res, (tData) => {
      const tv = bEuLeadsCv.tokenVldn(tData);
      if (tv.flag) {
        bEuLeadsSrvc.getB2bEuLeadView(req.params.recordid, tData.tokenData, (resObj) => {
          const apiRes = {...resObj, userObj: tData?.data};
          util.sendApiRes(res, apiRes);
        });
      } else util.sendApiRes(res, tv.result);
    });
  } else util.sendApiRes(res, vds.result);
}

const putB2bEuLeadTemplateUpdate = (req, res) => {
  const vds = bEuLeadsCv.templateVldn(req);
  if (vds.flag) {
    tokens.refreshToken(req.headers.ctpb2batoken, res, (tData) => {
      const tv = bEuLeadsCv.tokenVldn(tData);
      if (tv.flag) {
        bEuLeadsSrvc.putB2bEuLeadTemplateUpdate(req.params.recordid, req.body, tData, (resObj) => {
          const apiRes = {...resObj, userObj: tData?.data};
          util.sendApiRes(res, apiRes);
        });
      } else util.sendApiRes(res, tv.result);
    });
  } else util.sendApiRes(res, vds.result);
}

const getB2bEuLeadHistoryList = (req, res) => {
  const vds = bEuLeadsCv.viewVldn(req);
  if (vds.flag) {
    tokens.refreshToken(req.headers.ctpb2batoken, res, (tData) => {
      const tv = bEuLeadsCv.tokenVldn(tData);
      if (tv.flag) {
        bEuLeadsSrvc.getB2bEuLeadHistoryList(req.params.recordid, tData.tokenData, (resObj) => {
          const apiRes = {...resObj, userObj: tData?.data};
          util.sendApiRes(res, apiRes);
        });
      } else util.sendApiRes(res, tv.result);
    });
  } else util.sendApiRes(res, vds.result);
}

const postB2bLeadPriorityCreate = (req, res) => {
  const vds = bEuLeadsCv.priortyCreateVldn(req);
  if (vds.flag) {
    tokens.refreshToken(req.headers.ctpb2batoken, res, (tData) => {
      const tv = bEuLeadsCv.tokenVldn(tData);
      if (tv.flag) {
        bEuLeadsSrvc.postB2bLeadPriorityCreate(req.params.recordId, req.body, tData.tokenData, (resObj) => {
          const apiRes = {...resObj, userObj: tData?.data};
          util.sendApiRes(res, apiRes);
        });
      } else {
        util.sendApiRes(res, tv.result);
      }
    });
  } else {
    util.sendApiRes(res, vds.result);
  }
}

const postB2bLeadReasgnUsrArr = (req, res) => {
  const vds = bEuLeadsCv.leadReassignVldn(req);
  if (vds.flag) {
    tokens.refreshToken(req.headers.ctpb2batoken, res, (tData) => {
      const tv = bEuLeadsCv.tokenVldn(tData);
      if (tv.flag) {
        bEuLeadsSrvc.postB2bLeadReasgnUsrArr(req.params.recordId, req.body, tData, (resObj) => {
          const apiRes = {...resObj, userObj: tData?.data};
          util.sendApiRes(res, apiRes);
        });
      } else {
        util.sendApiRes(res, tv.result);
      }
    });
  } else {
    util.sendApiRes(res, vds.result);
  }
}

const getB2bEuLeadTeam = (req, res) => {
  const vds = bEuLeadsCv.viewVldn(req);
  if (vds.flag) {
    tokens.refreshToken(req.headers.ctpb2batoken, res, (tData) => {
      const tv = bEuLeadsCv.tokenVldn(tData);
      if (tv.flag) {
        bEuLeadsSrvc.getB2bEuLeadTeam(req.params.recordid, req.body, tData.tokenData, (resObj) => {
          const apiRes = {...resObj, userObj: tData?.data};
          util.sendApiRes(res, apiRes);
        });
      } else util.sendApiRes(res, tv.result);
    });
  } else util.sendApiRes(res, vds.result);
}

const putB2bLeadUpdate = (req, res) => {      
  const vds = bEuLeadsCv.leadDataUpdtVldn(req);  
  if (vds.flag) {
    tokens.refreshToken(req.headers.ctpb2batoken, res, (tData) => {
      const tv = bEuLeadsCv.tokenVldn(tData);
      if (tv.flag) {
        bEuLeadsSrvc.putB2bLeadUpdate(req.body, tData.tokenData, (resObj) => {
          const apiRes = { ...resObj, userObj: tData?.data };
          util.sendApiRes(res, apiRes);
        });
      } else {
        util.sendApiRes(res, tv.result);
      }
    });
  } else {
    util.sendApiRes(res, vds.result);
  }
}

const postB2bEuLeadTempCount = (req, res) => {
  const vds = bEuLeadsCv.tempVldn(req);
  if (vds.flag) {
    tokens.refreshToken(req.headers.ctpb2batoken, res, (tData) => {
      const tv = bEuLeadsCv.tokenVldn(tData);
      if (tv.flag) {
        bEuLeadsSrvc.postB2bEuLeadTempCount(req.body, tData.tokenData, (resObj) => {
          const apiRes = {...resObj, userObj: tData?.data};
          util.sendApiRes(res, apiRes);
        });
      } else {
        util.sendApiRes(res, tv.result);
      }
    });
  } else {
    util.sendApiRes(res, vds.result);
  }
}

const postB2bEuLeadTempApprove = (req, res) => {
  const vds = bEuLeadsCv.tempVldn(req);
  if (vds.flag) {
    tokens.refreshToken(req.headers.ctpb2batoken, res, (tData) => {
      const tv = bEuLeadsCv.tokenVldn(tData);
      if (tv.flag) {
        bEuLeadsSrvc.postB2bEuLeadTempApprove(req.body, tData.tokenData, (resObj) => {
          const apiRes = {...resObj, userObj: tData?.data};
          util.sendApiRes(res, apiRes);
        });
      } else {
        util.sendApiRes(res, tv.result);
      }
    });
  } else {
    util.sendApiRes(res, vds.result);
  }
}

module.exports = {
  getB2bEuLeadsList, putB2bEuLeadStatusUpdate, getB2bEuSubLeadsList, getB2bEuLeadView, 
  putB2bEuLeadTemplateUpdate, getB2bEuLeadHistoryList, postB2bLeadPriorityCreate, postB2bLeadReasgnUsrArr,
  getB2bEuLeadTeam, putB2bLeadUpdate, postB2bEuLeadTempCount, postB2bEuLeadTempApprove
}
