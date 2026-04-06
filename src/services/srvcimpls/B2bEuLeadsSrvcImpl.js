/**
 * Copyright (C) SkillworksIT Solutions Pvt Ltd - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skillworks IT <contact@skillworksit.com>, Aug 2024
 */

const async = require('async');
const config = require('config');

const ApiCalls = require('../../ApiCalls');
const b2bEuLeadsDaos = require('../../daos/B2bEuLeadsDaos');
const SetRes = require('../../SetRes');
const mail = require('../../../config/mail');
const logger = require('../../lib/logger');

const getB2bEuLeadsListWithAsync = (matchQuery, countQuery, reqBody, callback) => {
  async.parallel([
    function (cb1) {
      b2bEuLeadsDaos.getB2bLeadsList(matchQuery, reqBody, (resObj1) => {
        cb1(null, resObj1.resData.result);
      });
    },
    function (cb2) {
      b2bEuLeadsDaos.leadsAggregateQuery(countQuery, (resObj2) => {
        cb2(null, resObj2.resData.result);
      });
    },
  ], function (err, result) {
    if (err) {
      logger.error('There was an Un-known Error occured in daos/B2bEuLeadsSrvcImpls.js' + 'at getB2bEuLeadsListWithAsync:' + err);
    }
    let resArr = {}
    if (result) {
      resArr = { leadsListCount: result[0].leadsListCount, leadsList: result[0].leadsList, leadsCountByStatus: result[1] }
    } else {
      resArr = { leadsListCount: result[0].leadsListCount, leadsList: result[0].leadsList, leadsCountByStatus: result[1] };
    }
    callback(SetRes.successRes(resArr));
  });
}

const SendSTMEmail = (data, tData) => {
  const mailSub = 'CT Portal - Send To Marketing Request';
  const uData = data.ua && data.ua.length ? data.ua.filter(item => (item.role == 'Onsite Lead' || item.role == 'Onsite Manager' || item.role == 'Offshore Manager' || item.role == 'Offshore Lead')) : [];
  uData && uData.length && uData.forEach(item => sendEmail(item.name, item.emID, data.euName, data.euMobCcNum, data.euEmID, data.wStatus, mailSub, tData, data.ofsVrfy));
}

const SendInMarketingMail = (data, tData) => {  
  const mailSub = 'CT Portal - Assigned Candidate for Marketing';
  const recData = data.ua && data.ua.length ? data.ua.filter(item => (item.role == 'Recruiter')) : [];
  const uData = data.ua && data.ua.length ? data.ua.filter(item => (item.role == 'Recruiter' || item.role == 'Offshore Manager' || item.role == 'Offshore Lead' || item.role == 'Mentor')) : [];
  recData && recData.length && recData.forEach(item => sendCanEmail(data.euName, data.euEmID, item.name, item.mobCcNum, item.emID, tData));
  uData && uData.length && uData.forEach(item => sendEmail(item.name, item.emID, data.euName, data.euMobCcNum, data.euEmID, data.wStatus, mailSub, tData, data.ofsVrfy));
}

const SendMentorMail = (data, tData) => {
  const mailSub = 'CT Portal - Candidate Sent to Training';
  const mData = data.ua && data.ua.length ? data.ua.filter(item => (item.role == 'Mentor')) : [];
  mData && mData.length && mData.forEach(item => tData.iss !== item._id && sendEmail(item.name, item.emID, data.euName, data.euMobCcNum, data.euEmID, data.wStatus, mailSub, tData, data.ofsVrfy));
}

const sendOffShrReviewMail = (data, tData) => {
  const mailSub = 'CT Portal - Sent to Marketing Approved by Offshore Team';
  const uData = data.ua && data.ua.length ? data.ua.filter(item => (item.role == 'Onsite Lead' || item.role == 'Onsite Manager' || item.role == 'Mentor')) : [];
  uData && uData.length && uData.forEach(item => sendEmail(item.name, item.emID, data.euName, data.euMobCcNum, data.euEmID, data.wStatus, mailSub, tData, data.ofsVrfy));
}

module.exports = {
  getB2bEuLeadsListWithAsync, SendSTMEmail, SendInMarketingMail, SendMentorMail, sendOffShrReviewMail
};

const sendEmail = (name, email, cName, cMobile, cMail, cwStatus, mailSub, tData, ofsVrfy) => {
  const bn = tData.bn;
  const ct1 = cwStatus == 'Trainy' ? 'Following candidate has been sent to Training.' : (cwStatus == 'Send To Marketing' && ofsVrfy ? 'Following candidate has been approved for Send To Marketing, by Offshore Team.' : cwStatus == 'In Marketing' ? 'Following candidate is In Marketing.' : 'Following candidate training has been completed, ready for marketing.');
  const ct2 = cwStatus == 'Trainy' ? 'train' : (cwStatus == 'Send To Marketing' && !ofsVrfy ? 'review and approve' : 'go through');
  const content = `
    <p>Dear ${name},</p>
    <p>${ct1}</p>
    <p>Candidate Name: <b>${cName}</b><br/>
      Candidate Mobile: <b>${cMobile}</b><br/>
      Candidate Email: <b>${cMail}</b><br/>
      Candidate Working Status: <b>${cwStatus}</b></p>
    <p>Please ${ct2} the candidate profile for Marketing.</p>
    <p>Sincerely,</p>
    <p><b>${bn}</b> Team</p>
  `;
  const body = { org: tData.org, b2b: tData.b2b};
  ApiCalls.getSmtpDetails(body, (err, resObj) => {
    if (resObj && resObj.status == '200') {
      const data = resObj.resData.result;
      if(data.smtp && data.smtpPort && data.senderMail && data.senderMailPswd && data.from){
        const smtpData = { service: data.service, host: data.smtp, port: data.smtpPort, user: data.senderMail, pass: data.senderMailPswd, from: data.from };
        mail.sendEMail(email, mailSub, content, smtpData, resObj => {});
      } else {
        const smtpData = { service: 'gmail', host: config.smtp, port: config.smtpPort, user: config.senderMail, pass: config.senderMailPswd, from: config.from }
        mail.sendEMail(email, mailSub, content, smtpData, resObj => {});
      }
    } else {
      const smtpData = { service: 'gmail', host: config.smtp, port: config.smtpPort, user: config.senderMail, pass: config.senderMailPswd, from: config.from }
      mail.sendEMail(email, mailSub, content, smtpData, resObj => {});
    }
  });
}

const sendCanEmail = (name, email, recName, recMobile, recMail, tData) => {
  const mailSub = 'Your Profile is In Marketing';
  const bn = tData.bn;
  const content = `
    <p>Dear ${name},</p>
    <p>Your profile has been approved for marketing.</p>
    <p>Your can do submissions and schedule interviews.</p>
    <p>Report To: <b>${recName}</b><br/>
      Contact Number: <b>${recMobile}</b><br/>
      Contact Email: <b>${recMail}</b></p>
    <p>If you have any questions or require assistance, please feel free to contact us at ${recMail + ' / ' + recMobile}.</p>
    <p>Sincerely,</p>
    <p><b>${bn}</b> Team</p>
  `;
  const body = { org: tData.org, b2b: tData.b2b};
  ApiCalls.getSmtpDetails(body, (err, resObj) => {
    if (resObj && resObj.status == '200') {
      const data = resObj.resData.result;
      if(data.smtp && data.smtpPort && data.senderMail && data.senderMailPswd && data.from){
        const smtpData = { service: data.service, host: data.smtp, port: data.smtpPort, user: data.senderMail, pass: data.senderMailPswd, from: data.from };
        mail.sendEMail(email, mailSub, content, smtpData, resObj => {});
      } else {
        const smtpData = { service: 'gmail', host: config.smtp, port: config.smtpPort, user: config.senderMail, pass: config.senderMailPswd, from: config.from }
        mail.sendEMail(email, mailSub, content, smtpData, resObj => {});
      }
    } else {
      const smtpData = { service: 'gmail', host: config.smtp, port: config.smtpPort, user: config.senderMail, pass: config.senderMailPswd, from: config.from }
      mail.sendEMail(email, mailSub, content, smtpData, resObj => {});
    }
  });
}
