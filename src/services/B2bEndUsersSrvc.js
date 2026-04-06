/**
 * Copyright (C) SkillworksIT Solutions Pvt Ltd - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skillworks IT <contact@skillworksit.com>, Aug 2024
 */

const async = require('async');

const cs = require('./CommonSrvc');
const SetRes = require('../SetRes');
const bEuDaoimpl = require('../daos/daosimpls/B2bEndUsersDaosImpl');
const bEuDao = require('../daos/B2bEndUsersDaos');
const bEuSrvcImpl = require('./srvcimpls/B2bEndUsersSrvcImpl');
const beExprSrvc = require('./B2bEuExprtnsSrvc');
const APiCalls = require('../ApiCalls');
const { errMsgs } = require('../consts/B2bEndUsersConsts.json');
const bEuLeadsDaoImpl = require('../daos/daosimpls/B2bEuLeadsDaoImpl');
const adrsSchema = require('../schemas/B2BEndUsersAdrs');
const certsSchema = require('../schemas/B2BEndUsersCerts');
const edsSchema = require('../schemas/B2BEndUsersEds');
const wrkAuthsSchema = require('../schemas/B2BEndUsersWrkAuths');
const expsSchema = require('../schemas/B2BEndUsersWrkExps');
const prflsSchema = require('../schemas/B2BEndUsersProfiles');

const getB2bCnsltntsList = (reqBody, tData, callback) => {
  const obj = bEuDaoimpl.cnsltntsListObj(reqBody, tData);
  bEuDao.getB2bCnsltntsList(obj, reqBody, callback);
}

const postB2bInviteCnsltnt = (reqBody, devInfo, tData, callback) => {
  const query = bEuDaoimpl.getCnsltDataByMail(reqBody, tData);
  bEuDao.getB2bCnsltntData(query, (resObj) => {
    if (resObj.status == '200') {
      if (reqBody.resendInvtn) {
        bEuSrvcImpl.resendInvtn(resObj, devInfo, reqBody, callback);
      } else {
        const ue = SetRes.uniqueErr(errMsgs.reInvMsg);
        callback(ue);
      }
    } else {
      const obj = bEuDaoimpl.createCnsltntObj(reqBody, tData);
      bEuDao.commonCreateFunc(obj, (resObj) => {
        if(resObj.status == '200')
          bEuSrvcImpl.createCnsltntSsn(resObj, reqBody.acTknGen, devInfo, snRes => {});
        callback(resObj);
      });
    }
  });
}

const getB2bConsultantView = (req, tData, callback) => {
  const obj = bEuDaoimpl.euiQry(req.params.recordid, tData);
  bEuDao.getB2bCnsltntData(obj, (resObj) => {
    if(resObj.status == '200'){
      const uiQry = bEuDaoimpl.usrData(req.params.recordid, tData);
      const data = Object.assign({}, resObj.resData.result.toObject());
      asyncFunct(uiQry, data, callback);
    } else {
      callback(resObj);
    }
  });
}

const postB2bCnsltntDelete = (recordId, reqBody, tData, callback) => {  
  if (reqBody.conKey) {
    APiCalls.submitData(recordId, tData.ctpb2batoken, (err, resData) => {
      if (resData?.data?.status == '204') {
        APiCalls.InvrwData(recordId, tData.ctpb2batoken, (err, res1Data) => {
          if (res1Data?.data?.status == '204') {
            const obj = bEuDaoimpl.postB2bCnsltntDelete(recordId, reqBody, tData.tokenData);
            bEuDao.postB2bCnsltntUpdate(obj.query, obj.deleteObj, (resObj) => {
              if(resObj.status == '200') {
                bEuSrvcImpl.deleteCanSsn(recordId, dsRes => {});
                const prfObj = bEuDaoimpl.usrData(recordId, tData.tokenData);
                bEuDao.proDelete(prfObj.qry, obj.deleteObj, (resData1) => {});
                bEuDao.eUserUpdateByEId(obj.query, obj.deleteObj, resObj.resData.result.ucNum, (resData2) => { });
                callback(SetRes.successRes('Consultant delete success'));
                APiCalls.consltIvtDelete(recordId, tData.ctpb2batoken, reqBody, (err, resData2) => {});
              } else callback(SetRes.deleteFailed('Consultant delete failed'));
            });
          } else callback(SetRes.deleteFailed(res1Data?.data?.status == '200' ? 'You cannot delete this consultant, because it has dependent interviews' : 'Consultant delete failed'));
        });
      } else callback(SetRes.deleteFailed(resData?.data?.status == '200' ? 'You cannot delete this consultant, because it has dependent submissions' : 'Consultant delete failed'));
    });
  } else {
    const obj = bEuDaoimpl.postB2bCnsltntDelete(recordId, reqBody, tData.tokenData);
    bEuDao.postB2bCnsltntDelete(obj.query, (resObj) => {
      if (resObj.status == '200') {
        bEuSrvcImpl.deleteCanSsn(recordId, dsRes => {});
        callback(SetRes.successRes('Consultant delete success'));
      } else {
        callback(SetRes.deleteFailed('Consultant delete failed'));
      }
    });
  }
}

const postB2bCnsltntResetPwdLink = (deviceInfo, recordId, reqBody, tData, callback) => {
  const getemailQuery = bEuDaoimpl.getMailData(recordId, reqBody.emID);
  bEuDao.getB2bCnsltntData(getemailQuery, (resData) => {
    if (resData.status == '200') {
      const tokenGen = cs.generateAccessToken();
      const delQuery = bEuDaoimpl.getSsnDataByUser(resData.resData.result);
      bEuDao.deleteEndUserSsn(delQuery, (resObj1) => {
        if(resObj1.status == '200') {
          const ctrObj = bEuDaoimpl.b2bEuSsnCreate(resData.resData.result, tokenGen, deviceInfo, tData);
          bEuDao.commonCreateFunc(ctrObj.ssnData, snRes => {
            if(snRes.status == '200') {
              bEuSrvcImpl.sendEmail(resData.resData.result, tokenGen, tData, (err, resObj2) => {});
              bEuDao.commonCreateFunc(ctrObj.ssncData, (succ) => {});
            }
            callback(snRes);
          });
        } else callback(SetRes.unKnownErr({}));
      });
    } else callback(resData);
  });
}

const postB2bCnsltntStatusUpdate = (recordId, reqBody, tData, callback) => {
  const obj = bEuDaoimpl.postB2bCnstsStatusUpdate(recordId, reqBody, tData);
  bEuDao.postB2bCnsltntUpdate(obj.query, obj.updateObj, (resObj) => {
    if (resObj.status == '200') {
      bEuDao.eUserUpdateByEId(obj.query, obj.updateObj, resObj.resData.result.ucNum, resObj2 => {});
      bEuSrvcImpl.deleteCanSsn(recordId, dsRes => {});
      callback(SetRes.successRes('Status update success'));
    } else {
      callback(SetRes.updateFailed('Status update failed'));
    }
  });
}

const putB2BCnstsPwsdChange = (reqBody, tData, callback) => {
  const passobj = bEuSrvcImpl.passObj(reqBody);
  if (passobj.salt) {
    const obj = bEuDaoimpl.putB2BCnstsPwsdChange(reqBody, passobj, tData);
    bEuDao.postB2bCnsltntUpdate(obj.query, obj.updateObj, (resObj) => {      
      if (resObj.status == '200') {
        bEuDao.eUserUpdateByEId(obj.query, obj.updateObj, resObj.resData.result.ucNum, resObj2 => {});
        bEuSrvcImpl.deleteCanSsn(reqBody.recordid, dsRes => {});
        callback(SetRes.successRes('Password update success'));
      } else callback(resObj);
    });
  } else {
    callback(SetRes.updateFailed('Password update failed'));
  }
}

const postB2bEuInviteInfo = (reqBody, tData, callback) => {
  const qry = bEuDaoimpl.euiQry(reqBody.euInv._id, tData);
  const ueuData = bEuDaoimpl.endUsrData(reqBody.euInv, tData);
  const euAdrsData = bEuDaoimpl.endUsrAdrsData(reqBody.euInvAdrs, reqBody.euInv, tData);
  const euWrkAuthData = bEuDaoimpl.endUsrWrkAuthData(reqBody.euInvWAuth, reqBody.euInv, tData);
  const euWrkExData = bEuDaoimpl.endUsrWrkExpData(reqBody.euInvWExp, reqBody.euInv, tData);
  const euPrfData = bEuDaoimpl.endUsrPrfData(reqBody.euInv, tData);
  bEuDao.postB2bCnsltntUpdate(qry, ueuData, (resObj) => {
    bEuDao.insertAdrsData(euAdrsData, resObj => {});
    createEducationdata(0, reqBody.euInvEds, reqBody.euInv, tData, (resObj) => {});
    reqBody.euInvCerts && reqBody.euInvCerts.length && createCertsdata(0, reqBody.euInvCerts, reqBody.euInv, tData, (resObj) => {});
    bEuDao.commonCreateFunc(euWrkAuthData, resObj => {});
    bEuDao.commonCreateFunc(euWrkExData, resObj => {});
    bEuDao.commonCreateFunc(euPrfData, resObj => {});
    if (resObj.status == '200') {
      const data = Object.assign({}, resObj.resData.result.toObject());
      const delQuery = bEuDaoimpl.getSsnDataByUser(data);
      bEuDao.deleteEndUserSsn(delQuery, (resObj1) => {});
      const euData = bEuDaoimpl.endUsrClnData(data, tData);
      bEuDao.commonCreateFunc(euData, resObj1 => {});
      const resD = { ...data, ...reqBody.euInv, euWrkExData, euWrkAuthData, euAdrsData, euInvCerts: reqBody.euInvCerts};
      const iFrom = (reqBody.euInv?.iFrom == 'Petition') ? false : true;
      if(iFrom) {
        const query = bEuLeadsDaoImpl.setLeadsCreateData(resD, tData);
        bEuDao.commonCreateFunc(query.leadCreatObj, resObj2 => {
          if (resObj2.status == '200') {
            bEuDao.commonCreateFunc(query.leadLyfcObj, resObj3 => {});
            bEuDao.commonCreateFunc(query.leadStsLcsObj, resObj4 => {});
            query.leadMrktLcsObj && bEuDao.commonCreateFunc(query.leadMrktLcsObj, resObj5 => {});
            callback(resObj2);
          } else {
            callback(resObj);
          }
        });
      }
      beExprSrvc.setEuLcsData(reqBody.euInv, reqBody.euInvWAuth, euPrfData, reqBody.euInvAdrs, tData);
    } else {
      callback(resObj);
    }
  });
}

module.exports = {
  getB2bCnsltntsList, postB2bInviteCnsltnt, getB2bConsultantView, postB2bCnsltntDelete, postB2bCnsltntResetPwdLink, postB2bCnsltntStatusUpdate, putB2BCnstsPwsdChange,
  postB2bEuInviteInfo
};


const createEducationdata = (i, euInvEds, euInv, tData, callback) => {
  if(i < euInvEds.length){
    const data = euInvEds[i];
    const euEdsData = bEuDaoimpl.endUsrEdsData(data, euInv, tData);
    bEuDao.commonCreateFunc(euEdsData, resObj => {
      createEducationdata(i + 1, euInvEds, euInv, tData, callback)
    });
  } else {
    callback('success')
  }
}

const createCertsdata = (i, euInvCerts, euInv, tData, callback) => {
  if(i < euInvCerts.length){
    const data = euInvCerts[i];
    const euCertsData = bEuDaoimpl.endUsrCertsData(data, euInv, tData);
    bEuDao.commonCreateFunc(euCertsData, resObj => {
      createCertsdata(i + 1, euInvCerts, euInv, tData, callback)
    });
  } else {
    callback('success')
  }
}

const asyncFunct = (uiQry, resObj, cb) => {
  async.parallel([
    function (callback) {
      bEuDao.getCommonListData(adrsSchema, uiQry, resObj1 => {
        callback(null, resObj1);
      });
    },
    function (callback1) {
      bEuDao.getCommonListData(certsSchema, uiQry, resObj2 => {
        callback1(null, resObj2);
      });
    },
    function (callback2) {
      bEuDao.getCommonListData(edsSchema, uiQry, resObj3 => {
        callback2(null, resObj3);
      });
    },
    function (callback3) {
      bEuDao.getCommonViewData(wrkAuthsSchema, uiQry, resObj4 => {
        callback3(null, resObj4);
      });
    },
    function (callback4) {
      bEuDao.getCommonViewData(expsSchema, uiQry, resObj5 => {
        callback4(null, resObj5);
      });
    },
    function (callback5) {
      bEuDao.getCommonViewData(prflsSchema, uiQry, resObj1 => {
        callback5(null, resObj1);
      });
    },
  ], function (err, result) {
    if (err) {
      logger.error('Un-known Error in daos/B2bEuUsersSrvc.js, at asyncFunct::' + err);
    }
    if (result) {
      const address = result[0].status == '200' ? result[0].resData.result : [];
      const certs = result[1].status == '200' ? result[1].resData.result : [];
      const education = result[2].status == '200' ? result[2].resData.result : [];
      const workAuths = result[3].status == '200' ? [result[3].resData.result] : [];
      const wrkExps = result[4].status == '200' ? [result[4].resData.result] : [];
      const profile = result[5].status == '200' ? [result[5].resData.result] : [];
      const data = {...resObj, address, workAuths, education, wrkExps, certs, profile};
      cb(SetRes.successRes(data));
    } else {
      const data = {...resObj, address: [], workAuths: [], education: [], wrkExps: [], certs: [], profile: []};
      cb(SetRes.noData(data));
    }
  });
}