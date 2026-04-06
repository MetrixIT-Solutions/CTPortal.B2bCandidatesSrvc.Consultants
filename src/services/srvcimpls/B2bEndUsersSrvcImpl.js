/**
 * Copyright (C) SkillworksIT Solutions Pvt Ltd - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by SkillworksIT <contact@skillworksit.com>, Aug 2024
 */

const config = require('config');
const {cdmn} = require('../../consts/B2bEndUsersConsts.json');
const mail = require('../../../config/mail');
const bEuDaoimpl = require('../../daos/daosimpls/B2bEndUsersDaosImpl');
const bEuDao = require('../../daos/B2bEndUsersDaos');
const cs = require('../CommonSrvc');
const ApiCalls = require('../../ApiCalls');

const resendInvtn = (resObj, devInfo, reqBody, callback) => {
  const query = bEuDaoimpl.getSsnDataByUser(resObj.resData.result);
  bEuDao.deleteEndUserSsn(query, (resObj1) => {
    createCnsltntSsn(resObj, reqBody.acTknGen, devInfo, callback);
  });
}

const createCnsltntSsn = (resObj, acTknGen, devInfo, callback) => {
  const obj = bEuDaoimpl.b2bEuSsnCreate(resObj.resData.result, acTknGen, devInfo);
  bEuDao.commonCreateFunc(obj.ssnData, (resObj2) => {
    if (resObj2.status == '200') {
      bEuDao.commonCreateFunc(obj.ssncData, (resObj3) => { });
    }
    callback(resObj2);
  });
}

const sendEmail = (usrData, atoken, tData, callback) => {
  const email = usrData.emID;
  const mailSub = 'CT Portal Password Reset Link';
  const name = usrData.fName ? usrData.fName : 'User'
  const bn = tData.bn;
  const link = cdmn[tData?.bc] + 'set-password/' + atoken;
  const content = `
    <p>Dear ${name}</p>
    <p>Welcome to <b>${bn}!</b></p>
    <p>We received a request to reset your account password. You can change your password by clicking the link below:.</p>
    <p><a target='_blank' href='${link}'>Click here</a> to input your acount details (or) Open Link: ${link}</p>
    <p>For your security, this link will expire in 30min</p>
    <p>If you have any queries, feel free to reach us at ${tData.eid}.</p>
    <p>Sincerely,</p>
    <p><b>${bn}</b> Team</p>
  `;
  const body = { org: tData.org, b2b: tData.b2b};
  ApiCalls.getSmtpDetails(body, (err, resObj) => {
    if (resObj && resObj.status == '200') {
      const data = resObj.resData.result;
      if(data.smtp && data.smtpPort && data.senderMail && data.senderMailPswd && data.from){
        const smtpData = { service: data.service, host: data.smtp, port: data.smtpPort, user: data.senderMail, pass: data.senderMailPswd, from: data.from };
        mail.sendEMail(email, mailSub, content, smtpData, callback);
      } else {
        const smtpData = { service: 'gmail', host: config.smtp, port: config.smtpPort, user: config.senderMail, pass: config.senderMailPswd, from: config.from }
        mail.sendEMail(email, mailSub, content, smtpData, callback);
      }
    } else {
      const smtpData = { service: 'gmail', host: config.smtp, port: config.smtpPort, user: config.senderMail, pass: config.senderMailPswd, from: config.from }
      mail.sendEMail(email, mailSub, content, smtpData, callback);
    }
  });
}
const passObj = (reqBody) => {
  const logPswdLav = reqBody.password ? cs.genSalt(32) : '';
  const logPswdObj = logPswdLav ? cs.encryptStr(reqBody.password, logPswdLav) : { salt: '', strHash: '' };
  return logPswdObj;
}

const deleteCanSsn = (_id, callback) => {
  const query = bEuDaoimpl.getSsnDataByUser({_id});
  bEuDao.deleteEndUserSsn(query, callback);
}

module.exports = {
  resendInvtn, createCnsltntSsn, sendEmail, passObj, deleteCanSsn
};
