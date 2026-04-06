/**
 * Copyright (C) SkillworksIT Solutions Pvt Ltd - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skillworks IT <contact@skillworksit.com>, Aug 2024
 */

const config = require('config');
const axios = require('axios');

const submitData = (recordid, ctpb2batoken, callback) => {
  const headers = { headers: {ctpb2batoken} };
  axios.get(config.submitDataApi + recordid, headers)
  .then((res) => callback(null, res)).catch((err) => callback(err, err?.response || null));
}

const InvrwData = (recordid, ctpb2batoken, callback) => {
  const headers = { headers: {ctpb2batoken} };
  axios.get(config.intrvwDataApi + recordid, headers)
  .then((res) => callback(null, res)).catch((err) => callback(err, err?.response || null));
}

const consltIvtDelete = (recordId, ctpb2batoken, data, callback) => {
  const headers = {ctpb2batoken};
  axios.delete(config.consltIvtDelApi + recordId, {data, headers})
  .then((res) => callback(null, res.data.resData)).catch((err) => callback(err, null));
}
const getSmtpDetails = (body, callback) => {
  axios.post(config.getSmtpDetailsApi, body, {}).then((res) => callback(null, res.data)).catch((err) => callback(err, null));
}

const b2bInviteStatusUpdate = (recordId, data, ctpb2batoken, callback) => {
  const headers = { headers: {ctpb2batoken} };
  axios.put(config.b2bInvStatusUpdateApi + recordId, data, headers).then((res) => callback(null, res.data)).catch((err) => callback(err, null));
}

const b2bLeadTempCkLstCreate = (data, ctpb2batoken, callback) => {
  const headers = { headers: {ctpb2batoken} };
  axios.post(config.b2bLeadTempCklCreateApi, data, headers).then((res) => callback(null, res.data)).catch((err) => callback(err, null));
}

module.exports = {
  submitData, InvrwData, consltIvtDelete, getSmtpDetails, b2bInviteStatusUpdate, b2bLeadTempCkLstCreate
};