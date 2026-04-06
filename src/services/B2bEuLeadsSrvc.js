/**
 * Copyright (C) SkillworksIT Solutions Pvt Ltd - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skillworks IT <contact@skillworksit.com>, Aug 2024
 */

const b2bEuLeadsDaosImpl = require('../daos/daosimpls/B2bEuLeadsDaoImpl');
const b2bEuLeadsSrvcImpl = require('./srvcimpls/B2bEuLeadsSrvcImpl');
const b2bEuLeadsDaos = require('../daos/B2bEuLeadsDaos');
const b2bEuDaos = require('../daos/B2bEndUsersDaos');
const b2bEuDaosImpl = require('../daos/daosimpls/B2bEndUsersDaosImpl');
const ApiCalls = require('../ApiCalls');

const getB2bEuLeadsList = (reqBody, tData, callback) => {
  const obj = b2bEuLeadsDaosImpl.b2bLeadsListQuery(reqBody, tData);
  b2bEuLeadsSrvcImpl.getB2bEuLeadsListWithAsync(obj.matchQuery, obj.countQuery, reqBody, callback);
}

const putB2bEuLeadStatusUpdate = (req, tData, callback) => {
  const body = req.body;
  const obj = b2bEuLeadsDaosImpl.b2bLeadWrkStatusUpdate(req.params.recordid, body, tData.tokenData);
  b2bEuLeadsDaos.putB2bLeadUpdate(obj.query, obj.updateObj, (resObj) => {
    if (resObj.status == '200') {
      const data = Object.assign({}, resObj.resData.result.toObject());
      const obj1 = b2bEuLeadsDaosImpl.setLeadsLfcObj(data, tData.tokenData, body.mrkt);
      b2bEuDaos.commonCreateFunc(obj1.leadLyfcObj, resObj3 => {});
      b2bEuDaos.commonCreateFunc(obj1.leadStsLcsObj, resObj4 => {});
       obj1.leadMrktLcsObj && b2bEuDaos.commonCreateFunc(obj1.leadMrktLcsObj, resObj5 => {});
      body.status === 'Send To Marketing' && !body.ofsVrfy && b2bEuLeadsSrvcImpl.SendSTMEmail(resObj.resData.result, tData.tokenData);
      body.status === 'In Marketing' && b2bEuLeadsSrvcImpl.SendInMarketingMail(resObj.resData.result, tData.tokenData);
      body.status === 'Trainy' && b2bEuLeadsSrvcImpl.SendMentorMail(resObj.resData.result, tData.tokenData);
      body.ofsVrfy && body.status === 'Send To Marketing' && b2bEuLeadsSrvcImpl.sendOffShrReviewMail(resObj.resData.result, tData.tokenData);
      if ((body.status == 'Terminated' || body.status == 'Job Ended Terminated')) {
        const obj2 = b2bEuLeadsDaosImpl.b2bLeadsSsnData(resObj.resData.result.euUser, tData.tokenData);
        b2bEuLeadsDaos.deleteB2bLeadSsns(obj2, (resObj4) => { });
      }

      const query = b2bEuDaosImpl.euiQry(resObj.resData.result.euUser, tData.tokenData);
      b2bEuDaos.getB2bCnsltntData(query, (resObj1) => {
        if(resObj1.status == '200') {
          const cnstData = resObj1.resData.result;
          const pReports = body.pReports && body.pReports.length ? [...new Set([...cnstData.pReports, ...body.pReports])] : [...new Set([...cnstData.pReports])];
          b2bEuDaos.postB2bCnsltntUpdate(query, {...obj.updateObj, pReports}, (resObj2) => {
            if (resObj2.status == '200') {
              const ucNum = resObj2.resData.result.ucNum;
              b2bEuLeadsDaos.eUserUpdateByEId(query, {...obj.updateObj, pReports}, ucNum, (resObj2) => { });
              const reqData = {invpReports: pReports, cnsKey: true, status: 'Active'};
              body.status === 'In Marketing' && ApiCalls.b2bInviteStatusUpdate(cnstData._id, reqData, tData.ctpb2batoken, (err, resObj3) => {});
            }
          });
        }
      });
    }
    callback(resObj)
  });
}

const getB2bEuSubLeadsList = (reqBody, tData, callback) => {
  const qry = b2bEuLeadsDaosImpl.b2bSubLeadsListQuery(reqBody, tData);
  b2bEuLeadsDaos.getLeadsList(qry, callback);
}

const getB2bEuLeadView = (id, tData, callback) => {
  const qry = b2bEuLeadsDaosImpl.b2bLeadView(id, tData);
  b2bEuLeadsDaos.getB2bEuLeadView(qry, callback);
}

const putB2bEuLeadTemplateUpdate = (id, reqBody, tData, callback) => {
  const qry = b2bEuLeadsDaosImpl.b2bLeadView(id, tData.tokenData);
  const uObj = b2bEuLeadsDaosImpl.setB2bLeadtemplateData(reqBody, tData.tokenData);
  b2bEuLeadsDaos.putB2bLeadUpdate(qry, uObj, resObj => {
    if (resObj.status == '200') {
      const data = resObj.resData.result;
      const lData = Object.assign({}, data.toObject());
      const ldsLfc = b2bEuLeadsDaosImpl.setLdsLfcData(lData, tData.tokenData);
      b2bEuDaos.commonCreateFunc(ldsLfc, (resObj3) => {
        callback(resObj);
      });
      const temData = b2bEuLeadsDaosImpl.tempData({...lData, lType: reqBody.lType, tdCount: reqBody.tdCount}, reqBody.template);
      ApiCalls.b2bLeadTempCkLstCreate(temData, tData.ctpb2batoken, (err, resObj) => {});
    } else callback(resObj);
  });
}

const getB2bEuLeadHistoryList = (id, tData, callback) => {
  const qry = b2bEuLeadsDaosImpl.b2bLeadLfsView(id, tData);
  b2bEuLeadsDaos.getB2bEuLeadHistoryList(qry, callback);
}

const postB2bLeadPriorityCreate = (id, reqBody, tData, callback) => {
  const qry = b2bEuLeadsDaosImpl.b2bLeadView(id, tData);
  const uObj = b2bEuLeadsDaosImpl.setB2bLeadPriortyData(reqBody, tData);
  b2bEuLeadsDaos.putB2bLeadUpdate(qry, uObj, callback);
}

const postB2bLeadReasgnUsrArr = (id, reqBody, tData, callback) => {
  const qry = b2bEuLeadsDaosImpl.b2bLeadView(id, tData.tokenData);
  const uObj = b2bEuLeadsDaosImpl.setB2bLeadUaUpdate(reqBody, tData.tokenData);
  b2bEuLeadsDaos.putB2bLeadUpdate(qry, uObj, (resObj) => {
    if(resObj.status == '200'){
      const query = b2bEuDaosImpl.euiQry(resObj.resData.result.euUser, tData.tokenData);
      b2bEuDaos.postB2bCnsltntUpdate(query, uObj, (resObj1) => {
        resObj1.status === '200' && bEuDao.eUserUpdateByEId(query, uObj, resObj1.resData.result.ucNum, resObj2 => {});
      });
      const reqData = {invpReports: uObj.pReports, cnsKey: true, status: 'Active'};
      ApiCalls.b2bInviteStatusUpdate(resObj.resData.result.euUser, reqData, tData.ctpb2batoken, (err, resObj3) => {});
    }
    callback(resObj);
  });
}

const getB2bEuLeadTeam = (id, reqBody, tData, callback) => {
  const qry = reqBody.status ? b2bEuLeadsDaosImpl.b2bLeadStsTeamQry(id, tData) : b2bEuLeadsDaosImpl.b2bLeadTeamQry(id, tData);
  b2bEuLeadsDaos.getB2bEuLeadView(qry, resObj => {
    if (resObj.status == '200') {
      callback(resObj);
    } else if (!reqBody.status && resObj.status == '204') {
      b2bEuDaos.getB2bCnsltntData(qry, resObj1 => {
        if (resObj1.status == '200') {
          callback(resObj1);
        } else if (resObj.status == '204') {
          b2bEuLeadsDaos.getB2bEuLeadClsdView(qry, callback);
        } else callback(resObj1);
      });  
    } else callback(resObj);
  });
}

const putB2bLeadUpdate = (reqBody, tData, callback) => {
  const qryObj = b2bEuLeadsDaosImpl.setLeadUpdateQuery(reqBody, tData);
  b2bEuLeadsDaos.putB2bprofileLeadUpdate(qryObj.query, qryObj.updateObj, callback);
}

const postB2bEuLeadTempCount = (reqBody, tData, callback) => {
  const qryObj = b2bEuLeadsDaosImpl.setltCountObj(reqBody, tData);
  b2bEuLeadsDaos.putB2bLeadUpdate(qryObj.query, qryObj.updateObj, callback);
}

const postB2bEuLeadTempApprove = (reqBody, tData, callback) => {
  const qryObj = b2bEuLeadsDaosImpl.setltappObj(reqBody, tData);
  b2bEuLeadsDaos.putB2bLeadUpdate(qryObj.query, qryObj.updateObj, callback);
}

module.exports = {
  getB2bEuLeadsList, putB2bEuLeadStatusUpdate, getB2bEuSubLeadsList, getB2bEuLeadView, 
  putB2bEuLeadTemplateUpdate, getB2bEuLeadHistoryList, postB2bLeadPriorityCreate, postB2bLeadReasgnUsrArr,
  getB2bEuLeadTeam, putB2bLeadUpdate, postB2bEuLeadTempCount, postB2bEuLeadTempApprove
};
