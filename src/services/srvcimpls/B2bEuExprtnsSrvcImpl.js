/**
 * Copyright (C) SkillworksIT Solutions Pvt Ltd - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by SkillworksIT <contact@skillworksit.com>, Aug 2024
 */

const async = require('async');
var moment = require('moment');
const config = require('config');

const bEuExprDaoimpl = require('../../daos/daosimpls/B2bEuExprtnsDaosImpl');
const bEuDao = require('../../daos/B2bEndUsersDaos');
const logger = require('../../lib/logger');
const SetRes = require('../../SetRes');
const bEuExpDao = require('../../daos/B2bEuExprtnsDaos');
const mail = require('../../../config/mail');
const ApiCalls = require('../../ApiCalls');

const setEuLcsData = (userD, euInvWAuth, euPrfData, adrsData, tData) => {
  const obj = bEuExprDaoimpl.setExpDatesData(euInvWAuth, euPrfData, adrsData);
  const {ssn, unID, psprt, visa, i94, wrkAuth} = obj;
  const ssnObj = bEuExprDaoimpl.endUsrExprnData(userD, ssn, tData);
  const uniObj = bEuExprDaoimpl.endUsrExprnData(userD, unID, tData);
  const passObj = bEuExprDaoimpl.endUsrExprnData(userD, psprt, tData);
  const visaObj = bEuExprDaoimpl.endUsrExprnData(userD, visa, tData);
  const i94Obj = bEuExprDaoimpl.endUsrExprnData(userD, i94, tData);
  const wrkAuthObj = bEuExprDaoimpl.endUsrExprnData(userD, wrkAuth, tData);
  {(ssn.newObj.num || ssn.newObj.expDt) && bEuDao.commonCreateFunc(ssnObj.euExprtns, (resObj3) => {
    resObj3.status === '200' && bEuDao.commonCreateFunc(ssnObj.euExprtnsLc, (resLcObj3) => {});
  })};
  (unID.newObj.strDt || unID.newObj.expDt) && bEuDao.commonCreateFunc(uniObj.euExprtns, (resObj4) => {
    resObj4.status === '200' && bEuDao.commonCreateFunc(uniObj.euExprtnsLc, (resLcObj4) => {});
  });
  (psprt.newObj.strDt || psprt.newObj.expDt) && bEuDao.commonCreateFunc(passObj.euExprtns, (resObj5) => {
    resObj5.status === '200' && bEuDao.commonCreateFunc(passObj.euExprtnsLc, (resLcObj5) => {});
  });
  (visa.newObj.strDt || visa.newObj.expDt) && bEuDao.commonCreateFunc(visaObj.euExprtns, (resObj6) => {
    resObj6.status === '200' && bEuDao.commonCreateFunc(visaObj.euExprtnsLc, (resLcObj6) => {});
  });
  (i94.newObj.strDt || i94.newObj.expDt) && bEuDao.commonCreateFunc(i94Obj.euExprtns, (resObj8) => {
    resObj8.status === '200' && bEuDao.commonCreateFunc(i94Obj.euExprtnsLc, (resLcObj8) => {});
  });
  (wrkAuth.newObj.strDt || wrkAuth.newObj.expDt) && bEuDao.commonCreateFunc(wrkAuthObj.euExprtns, (resObj9) => {
    resObj9.status === '200' && bEuDao.commonCreateFunc(wrkAuthObj.euExprtnsLc, (resLcObj9) => {});
  });
}

const getEuExprtnsListByUserWithAsync = (reqBody, tData, callback) => {
  async.parallel([
    function (cb1) {
      const obj = bEuExprDaoimpl.getExpirationListByUser(reqBody, 'User', tData);
      bEuExpDao.getB2bEuExpirationsListByUser(obj.query, (resObj1) => {
        cb1(null, resObj1.resData.result);
      });
    },
    function (cb2) {
      const query = bEuExprDaoimpl.getExpirationListByAggQuery(reqBody, tData);
     bEuExpDao.getB2bEuExpirationsListByAggQry(query, (resObj2) => {
        cb2(null, resObj2.resData.result);
      });
    }
  ], function (err, result) {
    if (err) {
      logger.error('There was an Un-known Error occured in daos/B2bEuExpSrvcImpl.js' + 'at getEuExprtnsListByUserWithAsync:' + err);
    }
    let resArr = {}
    if (result) {
      const expTotalList = result[0].length ? result[0] : [];
      const expLatestList = result[1].length  ? result[1] : [];
      resArr = {expTotalList, expLatestList};
      callback(SetRes.successRes(resArr));
    } else {
      callback(SetRes.noData(resArr));
    }
  });
}

const getExpDataByAsync = (cType) => {
  async.parallel([
    function (cb1) {
      const query = bEuExprDaoimpl.getExpData('Passport', cType);
      bEuExpDao.getB2bEuExpirationsListByAggQry(query, (resObj) => {
        cb1(null, resObj.resData.result);
      });
    },
    function (cb2) {
      if (cType == 'Weekly') {
        const query = bEuExprDaoimpl.getExpData('USid', cType);
        bEuExpDao.getB2bEuExpirationsListByAggQry(query, (resObj2) => {
          cb2(null, resObj2.resData.result);
        });
      } else cb2(null, []);
    },
    function (cb3) {
      if (cType !== 'Daily') {
        const query = bEuExprDaoimpl.getExpData('WrkAuth', cType);
        bEuExpDao.getB2bEuExpirationsListByAggQry(query, (resObj3) => {
          cb3(null, resObj3.resData.result);
        });
      } else cb3(null, []);
    },
  ], function (err, result) {
    if (err) {
      logger.error('There was an Un-known Error occured in daos/B2bEuExpSrvcImpl.js' + 'at getExpDataByAsync:' + err);
    }
    if (result) {
      const passData = result[0].length ? result[0] : [];
      const usidData = result[1].length ? result[1] : [];
      const wrkAthData = result[2].length ? result[2] : [];
      passData.length && passData.forEach(item => sendPassPortEmail(item));
      usidData.length && usidData.forEach(item => sendUsIdEmail(item));
      wrkAthData.length && wrkAthData.forEach(item => sendWrkAuthEmail(item));

    } else {
      logger.error('There was an Un-known Error occured in daos/B2bEuExpSrvcImpl.js' + 'at getExpDataByAsync:');
    }
  });
}

module.exports = {
  setEuLcsData, getEuExprtnsListByUserWithAsync, getExpDataByAsync
};

const sendPassPortEmail = (data) => {
  const email = data.emID;
  const mailSub = 'Reminder: Passport Expiry';
  const name = data.name ? data.name : 'User';
  const expDtStr = data.expDtStr ? moment(data.expDtStr).format('DD MMM, YYYY') : '';
  const content = `
    <p>Dear ${name},</p>
    <p>We hope this message finds you well.</p>
    <p>This is a gentle reminder that our records indicate your passport is due to expire on <b>${expDtStr}</b>.</p>
    <p>To ensure uninterrupted processing of any travel or visa-related requirements, we kindly request you to initiate the renewal process at the earliest convenience and share the updated passport details with us once available.</p>
    <p>If you have already initiated the renewal process or received the renewed passport, please disregard this message or send us the updated document.</p>
    <p>Should you have any questions or need assistance, feel free to reach out.</p>
    Best Regards<br /><b>${data.orgName}</b>
  `;
  const body = { org: data.org, b2b: data.b2b};
    ApiCalls.getSmtpDetails(body, (err, resObj) => {
      if (resObj && resObj.status == '200') {
        const data = resObj.resData.result;
        if(data.smtp && data.smtpPort && data.senderMail && data.senderMailPswd && data.from){
          const smtpData = { service: data.service, host: data.smtp, port: data.smtpPort, user: data.senderMail, pass: data.senderMailPswd, from: data.from };
          mail.sendEMail(email, mailSub, content, smtpData, (resObj) => {});
        } else {
          const smtpData = { service: 'gmail', host: config.smtp, port: config.smtpPort, user: config.senderMail, pass: config.senderMailPswd, from: config.from }
          mail.sendEMail(email, mailSub, content, smtpData, (resObj) => {});
        }
      } else {
        const smtpData = { service: 'gmail', host: config.smtp, port: config.smtpPort, user: config.senderMail, pass: config.senderMailPswd, from: config.from }
        mail.sendEMail(email, mailSub, content, smtpData, (resObj) => {});
      }
    });
}

const sendUsIdEmail = (data) => {
  const email = data.emID;
  const mailSub = 'Reminder: U.S. ID Expiry';
  const name = data.name ? data.name : 'User';
  const newObj = data.newObj;
  const expDtStr = data.expDtStr ? moment(data.expDtStr).format('DD MMM, YYYY') : '';
  const content = `
   <p>Dear ${name},</p>
   <p>We hope this message finds you well.</p>
   <p>This is a friendly reminder that the U.S. identification document <b>${newObj?.name + '-' + newObj?.num}</b> we have on record for you is set to expire on <b>${expDtStr}</b>.</p>
   <p>Please ensure that your ID is renewed promptly and share a copy of the updated document with us for compliance and record-keeping purposes.</p>
   <p>If you have already renewed your ID, kindly submit the updated version at your earliest convenience.</p>
   <p>Should you have any questions or need assistance, feel free to reach out.</p>
    Best Regards<br /><b>${data.orgName}</b>
  `;
  const body = { org: data.org, b2b: data.b2b};
    ApiCalls.getSmtpDetails(body, (err, resObj) => {
      if (resObj && resObj.status == '200') {
        const data = resObj.resData.result;
        if(data.smtp && data.smtpPort && data.senderMail && data.senderMailPswd && data.from){
          const smtpData = { service: data.service, host: data.smtp, port: data.smtpPort, user: data.senderMail, pass: data.senderMailPswd, from: data.from };
          mail.sendEMail(email, mailSub, content, smtpData, (resObj) => {});
        } else {
          const smtpData = { service: 'gmail', host: config.smtp, port: config.smtpPort, user: config.senderMail, pass: config.senderMailPswd, from: config.from }
          mail.sendEMail(email, mailSub, content, smtpData, (resObj) => {});
        }
      } else {
        const smtpData = { service: 'gmail', host: config.smtp, port: config.smtpPort, user: config.senderMail, pass: config.senderMailPswd, from: config.from }
        mail.sendEMail(email, mailSub, content, smtpData, (resObj) => {});
      }
    });
}

const sendWrkAuthEmail = (data, callback) => {
  const email = data.emID;
  const mailSub = 'Reminder: Work Authorization Expiry';
  const name = data.name ? data.name : 'User';
  const newObj = data.newObj;
  const expDtStr = data.expDtStr ? moment(data.expDtStr).format('DD MMM, YYYY') : '';
  const content = `
   <p>Dear ${name},</p>
   <p>We hope this message finds you well.</p>
   <p>This is a courteous reminder that your current U.S. work authorization <b>${newObj?.status}</b> is set to expire on <b>${expDtStr}</b>, based on the information we have on file.</p>
   <p>Please ensure that your ID is renewed promptly and share a copy of the updated document with us for compliance and record-keeping purposes.</p>
   <p>If you have already renewed your ID, kindly submit the updated version at your earliest convenience.</p>
   <p>Should you have any questions or need assistance, feel free to reach out.</p>
    Best Regards<br /><b>${data.orgName}</b>
  `;
  const body = { org: data.org, b2b: data.b2b};
    ApiCalls.getSmtpDetails(body, (err, resObj) => {
      if (resObj && resObj.status == '200') {
        const data = resObj.resData.result;
        if(data.smtp && data.smtpPort && data.senderMail && data.senderMailPswd && data.from){
          const smtpData = { service: data.service, host: data.smtp, port: data.smtpPort, user: data.senderMail, pass: data.senderMailPswd, from: data.from };
          mail.sendEMail(email, mailSub, content, smtpData, (resObj) => {});
        } else {
          const smtpData = { service: 'gmail', host: config.smtp, port: config.smtpPort, user: config.senderMail, pass: config.senderMailPswd, from: config.from }
          mail.sendEMail(email, mailSub, content, smtpData, (resObj) => {});
        }
      } else {
        const smtpData = { service: 'gmail', host: config.smtp, port: config.smtpPort, user: config.senderMail, pass: config.senderMailPswd, from: config.from }
        mail.sendEMail(email, mailSub, content, smtpData, (resObj) => {});
      }
    });
}