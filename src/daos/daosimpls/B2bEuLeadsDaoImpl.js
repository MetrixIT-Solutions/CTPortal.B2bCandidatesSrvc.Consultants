/**
 * Copyright (C) SkillworksIT Solutions Pvt Ltd - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skillworks IT <contact@skillworksit.com>, Aug 2024
 */

var { v4: uuidv4 } = require('uuid');

const { uType, inAstatus } = require('../../consts/B2bEndUsersConsts.json');
const cs = require('../../services/CommonSrvc');
const B2BEuLeads = require('../../schemas/B2BEuLeads');
const B2BEuLeadsLcs = require('../../schemas/B2BEuLeadsLcs');
const B2BEuLeadsStsLcs = require('../../schemas/B2BEuLeadsStsLcs');
const B2BEuLeadsMrktLcs = require('../../schemas/B2BEuLeadsMrktLcs');
const B2BEuLeadsLc = require('../../schemas/B2BEuLeadsLcs');

const b2bLeadsListQuery = (reqBody, tData) => {
  return setListQuery(reqBody, tData);
}

const b2bLeadWrkStatusUpdate = (_id, reqBody, tData) => {
  const curUtc = cs.currUTCObj();
  const id = reqBody.intrvw ? {euUser: _id} : {_id};
  const query = { ...id, delFlag: false, b2b: tData.b2b };
  const upObj = reqBody.intrvw ? {} : setData(reqBody);
  const status = (reqBody.status == 'Terminated'|| reqBody.status == 'Job Ended Terminated') ? {uStatus: inAstatus} : {}
  const updateObj = {
    wStatus: reqBody.status,
    ...status,
    ...upObj,

    uuType: uType,
    uUser: tData.iss,
    uuName: tData.fn + ' ' + tData.ln,
    uDate: curUtc.currUTCDtTm,
    uDtStr: curUtc.currUTCDtTmStr,
  };

  return { query, updateObj };
}

const setData = (reqBody) => {
  const prsObj = reqBody?.pReports?.length ? {pReports: reqBody.pReports} : {};
  const uaObj = reqBody?.ua?.length ? {ua: reqBody.ua} : {};

  const mMobNum = reqBody.mMobNum ? reqBody.mMobNum + '<#$>' :  '';
  const mEmail = reqBody.mEmail ? reqBody.mEmail + '<#$>' :  '';
  const mVisaStatus = reqBody.mVisaStatus ? reqBody.mVisaStatus + '<#$>' :  '';
  const mJobTitle = reqBody.mJobTitle ? reqBody.mJobTitle + '<#$>' :  '';
  const mCurrClient = reqBody.mCurrClient ? reqBody.mCurrClient + '<#$>' :  '';
  const mPrevClient = reqBody.mPrevClient ? reqBody.mPrevClient :  '';
  const mSearchStr = reqBody.name + '<#$>' + mVisaStatus + mMobNum + mEmail + mJobTitle + mCurrClient + mPrevClient;

  return {
    notes: reqBody.notes || '', ...prsObj, mSearchStr,

    mVisaStatus: reqBody.mVisaStatus, mEmail: reqBody.mEmail, mMobNum: reqBody.mMobNum , mJobTitle: reqBody.mJobTitle, mCurrClient: reqBody.mCurrClient, mPrevClient: reqBody.mPrevClient,
    mMobCc: reqBody.mMobCc || '', mTexp: reqBody.mTexp || 0,
    mPrimSkills: reqBody.mPrimSkills || '',
    mWrkUrls: reqBody.mWrkUrls || [],
    mWrkAuthExpDtStr: reqBody.mWrkAuthExpDtStr || '',
    mUsaNatID: reqBody.mUsaNatID || '', 
    mUnidType: reqBody.mUnidType || '',
    mUnidExpDtStr: reqBody.mUnidExpDtStr || '',
    mState: reqBody.mState || '',
    mSCode: reqBody.mSCode || '',
    mCertificates: reqBody.mCertificates || [],

    ...uaObj,

    ofsVrfy: reqBody.ofsVrfy || false,
    ofsVrfyNotes: reqBody.ofsVrfyNotes || ''
  };
}
const b2bLeadStatusUpdate = (ustatus, tData) => {
  const curUtc = cs.currUTCObj();
  return {
    ustatus,

    uuType: uType,
    uUser: tData.iss,
    uuName: tData.fn + ' ' + tData.ln,
    uDate: curUtc.currUTCDtTm,
    uDtStr: curUtc.currUTCDtTmStr,
  };
}

const b2bLeadsSsnData = (uid, tData) => {
  return { uid, delFlag: false, b2b: tData.b2b };
}

const setLeadsCreateData = (reqBody, tData) => {
  const lData = setLeadsData(reqBody, tData);
  const leadCreatObj = new B2BEuLeads(lData);
  const leadLyfcObj = new B2BEuLeadsLcs({...lData, lid: lData._id});
  const leadStsLcsObj = new B2BEuLeadsStsLcs({...lData, lid: lData._id});
  const leadMrktLcsObj = reqBody.mrkt ? new B2BEuLeadsMrktLcs({...lData, lid: lData._id}) : null;
  return { leadCreatObj, leadLyfcObj, leadStsLcsObj, leadMrktLcsObj };
}

const b2bSubLeadsListQuery = (reqBody, tData) => {
  const org = reqBody.org ? {org: reqBody.org} : {org: tData.org};
  const pReports = reqBody.org ? {} : {pReports: {$in: [tData.iss]}};

  return {delFlag: false, b2b: tData.b2b, ...org, wStatus: { $in: ['In Marketing', 'Job Ended Marketing']}, ...pReports };
}

const b2bLeadView = (_id, tData) => {
  return { _id, delFlag: false, b2b: tData.b2b };
}

const setB2bLeadtemplateData = (reqBody, tData) => {
  const curUtc = cs.currUTCObj();
  return {$push: {
    temp: {
      _id: reqBody.template,
      tempCat: reqBody.tempCat,
      tempName: reqBody.tempName,
      urID: reqBody.urID,
      userRole: reqBody.userRole,
      urSeq: reqBody.urSeq,
      tdCount: reqBody.tdCount
    }
  }, $set: {
    uuType: uType,
    uUser: tData.iss,
    uuName: tData.fn + ' ' + tData.ln,
    uDate: curUtc.currUTCDtTm,
    uDtStr: curUtc.currUTCDtTmStr,
  }};
}

const b2bLeadLfsView = (lid, tData) => {
  return { lid, delFlag: false, b2b: tData.b2b };
}

const setLeadsLfcObj = (lData, tData, mrkt) => {
  const curUtc = cs.currUTCObj();
  const _id = uuidv4();
  const cDate = curUtc.currUTCDtTm;
  const cDtStr = curUtc.currUTCDtTmStr;
  const leadLyfcObj = new B2BEuLeadsLcs({...lData, _id, lid: lData._id, cDate, cDtStr, cuType: uType, cUser: tData.iss, cuName: tData.fn + ' ' + tData.ln});
  const leadStsLcsObj = new B2BEuLeadsStsLcs({...lData, _id, lid: lData._id, cDate, cDtStr, cuType: uType, cUser: tData.iss, cuName: tData.fn + ' ' + tData.ln});
  const leadMrktLcsObj = mrkt ? new B2BEuLeadsMrktLcs({...lData, _id, lid: lData._id, cDate, cDtStr, cuType: uType, cUser: tData.iss, cuName: tData.fn + ' ' + tData.ln}) : null;
  return { leadLyfcObj, leadStsLcsObj, leadMrktLcsObj };
}

const setB2bLeadPriortyData = (reqBody, tData) => {
  const curUtc = cs.currUTCObj();
  return {
    priority: reqBody.priority,
    uUser: tData.iss,
    uuType: uType,
    uuName: tData.fn + ' ' + tData.ln,
    uDate: curUtc.currUTCDtTm,
    uDtStr: curUtc.currUTCDtTmStr,
  };
}

const setB2bLeadUaUpdate = (reqBody, tData) => {
  const curUtc = cs.currUTCObj();
  return  {
    pReports: reqBody.pReports,
    ua: reqBody.ua,
    notes: reqBody.notes,
    uuType: uType,
    uUser: tData.iss,
    uuName: tData.fn + ' ' + tData.ln,
    uDate: curUtc.currUTCDtTm,
    uDtStr: curUtc.currUTCDtTmStr,
  };
}
const setLdsLfcData = (data, tData) => {
  const lfcObj = getLfcData(data, tData);
  return new B2BEuLeadsLc(lfcObj);
}

const tempData = (data, tempId) => {
  return {
    tempId,
    tdCount: data.tdCount,
    lid: data._id,
    leadId: data.leadId,
    lType: data.lType,
    team: data.team,
    tName: data.tName,
    tCode: data.tCode,
    report: data.report,
    rprtName: data.rprtName,
    rprtPrimary: data.rprtPrimary,
    pReports: data.pReports,
    euUser: data.euUser,
    euName: data.euName,
    euMobCcNum: data.euMobCcNum,
    euEmID: data.euEmID,
    euUID: data.euUID,
    euPrimary: data.euPrimary,
  };
}
const b2bLeadTeamQry = (team, tData) => ({delFlag: false, b2b: tData.b2b, team });

const b2bLeadStsTeamQry = (team, tData) => ({delFlag: false, b2b: tData.b2b, team, wStatus: {$nin: ['Terminated', 'Job Ended Terminated']}});

const setLeadUpdateQuery = (reqBody, tData) => {  
  const curUtc = cs.currUTCObj();
  const query = { 'ua._id': reqBody._id, delFlag: false, b2b: tData.b2b };
  const repObj = (reqBody?.userRole && reqBody?.emID) ? {'ua.$.role': reqBody.userRole,
    'ua.$.emID': reqBody.emID,
    'ua.$.refUID': reqBody.refUID,
    'ua.$.primary': reqBody.myPrimary} : {};
  const updateObj = {
    $set: { 
      rprtName: reqBody.name,
      'ua.$.name': reqBody.name, 
      'ua.$.mobCcNum': reqBody.mobCcNum,
      'ua.$.deskCcNum': reqBody.descCcNum,
      'ua.$.deskNumExtn': reqBody.descExtnsn,
      ...repObj,

      uuType: uType,
      uUser: tData.iss,
      uuName: tData.fn + ' ' + tData.ln,
      uDate: curUtc.currUTCDtTm,
      uDtStr: curUtc.currUTCDtTmStr
    }
  };
  return {query, updateObj};
}

const setltCountObj = (reqBody, tData) => {
  const curUtc = cs.currUTCObj();
  const query = { _id: reqBody.lid, 'temp._id': reqBody.tempId, delFlag: false, b2b: tData.b2b };
  const updateObj = {
    $set: {
      'temp.$.tdpCount': reqBody.tdpCount, 
      'temp.$.tdaCount': reqBody.tdaCount,
      'temp.$.tdcCount': reqBody.tdcCount, 
      'temp.$.tdoCount': reqBody.tdoCount,

      uuType: uType,
      uUser: tData.iss,
      uuName: tData.fn + ' ' + tData.ln,
      uDate: curUtc.currUTCDtTm,
      uDtStr: curUtc.currUTCDtTmStr
    }
  };
  return {query, updateObj};
}

const setltappObj = (reqBody, tData) => {
  const curUtc = cs.currUTCObj();
  const query = { _id: reqBody.lid, 'temp._id': reqBody.tempId, delFlag: false, b2b: tData.b2b };
  const updateObj = {
    $set: {
      'temp.$.tdaCount': reqBody.tdaCount,
      uuType: uType,
      uUser: tData.iss,
      uuName: tData.fn + ' ' + tData.ln,
      uDate: curUtc.currUTCDtTm,
      uDtStr: curUtc.currUTCDtTmStr
    }
  };
  return {query, updateObj};
}

module.exports = {
  b2bLeadsListQuery, b2bLeadWrkStatusUpdate, b2bLeadStatusUpdate, b2bLeadsSsnData, setLeadsCreateData, b2bSubLeadsListQuery, b2bLeadView, setB2bLeadtemplateData,
  b2bLeadLfsView, setLeadsLfcObj, setB2bLeadPriortyData, setB2bLeadUaUpdate, setLdsLfcData, tempData,
  b2bLeadTeamQry, b2bLeadStsTeamQry, setLeadUpdateQuery, setltCountObj, setltappObj
}

const setListQuery = (reqBody, tData) => {
  const searchStr = reqBody.searchStr || '';
  const euObj = reqBody?.euUser ? {euUser: reqBody.euUser} : {};
  const status = reqBody.status && reqBody.status.length ? { wStatus: { $in: reqBody.status } } : { wStatus: { $in: reqBody.wStatus } };
  const accesD = tData.ut != 'Employee' ? [] : [{'pReports': tData.iss}];
  const srchArr = reqBody?.sType === 'Marketing' ? [{ 'mSearchStr': { $regex: searchStr, $options: 'i' } }] : (reqBody?.sType === 'All' ? [{ 'searchStr': { $regex: searchStr, $options: 'i' } }, { 'mSearchStr': { $regex: searchStr, $options: 'i' } }] : [{ 'searchStr': { $regex: searchStr, $options: 'i' } }]);

  const matchQuery = {
    delFlag: false,
    b2b: tData.b2b,
    ...status, ...euObj,
    $and: [
      ...accesD,
      ...reqBody.filters,
      {$or: srchArr}
    ],
  };
  var countQuery = [
    {
      $match: { delFlag: false, b2b: tData.b2b, ...euObj, wStatus: { $in: reqBody.wStatus },
        $and: [ ...accesD, ...reqBody.filters, {$or: srchArr}]
      }
    },
    { $group: { _id: '$wStatus', count: { $sum: 1 } } }
  ];
  return { matchQuery, countQuery };
}

const setLeadsData = (reqBody, tData) => {
  const { euWrkAuthData, euWrkExData, euAdrsData, euInvCerts } = reqBody;
  const curUtc = cs.currUTCObj();
  const year = curUtc.currUTCYear - (curUtc.currUTCYear - 1);
  const day = curUtc.currUTCDayOfYear;
  const cuTmInScnds = curUtc.time;
  const fN = reqBody.fName;
  const lN = reqBody.lName;
  const leadId = fN.charAt(0) + lN.charAt(0) + year + day + '-' + 'L' + cuTmInScnds;
  const usaAdrs = euAdrsData && euAdrsData?.length > 0 ? euAdrsData.find(item => item.adrsType == 'USA RES') : {};
  const nAdrs = euAdrsData && euAdrsData?.length > 0 ? euAdrsData.find(item => item.adrsType == 'USA ID') : {};
  const certificates = euInvCerts && euInvCerts.length ? euInvCerts.map(item => item.cName) : [];
  const state =  nAdrs && nAdrs.state ? nAdrs.state : usaAdrs && usaAdrs.state ? usaAdrs.state : '';
  const sCode = nAdrs && nAdrs.sCode ? nAdrs.sCode : usaAdrs && usaAdrs.sCode ? usaAdrs.sCode  : '';
  const city =  nAdrs && nAdrs.city ? nAdrs.city : usaAdrs && usaAdrs.city ? usaAdrs.city : '';
  const cityCode = nAdrs && nAdrs.cityCode ? nAdrs.cityCode : usaAdrs && usaAdrs.cityCode ? usaAdrs.cityCode  : '';
  const resState = usaAdrs && usaAdrs.state ? usaAdrs.state : '';
  const resScode =  usaAdrs && usaAdrs.sCode ? usaAdrs.sCode : '';
  const resCity = usaAdrs && usaAdrs.city ? usaAdrs.city : '';
  const resCitycode =  usaAdrs && usaAdrs.cityCode ? usaAdrs.cityCode : '';
  const vs = euWrkAuthData.visaStatus ? euWrkAuthData.visaStatus + '<#$>' : '';
  const searchStr = reqBody.name + '<#$>' + reqBody.mobCcNum + '<#$>'+ reqBody.emID + '<#$>'+ vs + euWrkExData.primSkills + '<#$>' + state + '<#$>' + sCode + '<#$>' + resState + '<#$>' + resScode + '<#$>' + euWrkExData.jobTitle + '<#$>' + certificates.toString();
  const mMobNum = reqBody.mMobNum ? reqBody.mMobNum + '<#$>' :  '';
  const mEmail = reqBody.mEmail ? reqBody.mEmail + '<#$>' :  '';
  const mVisaStatus = reqBody.mVisaStatus ? reqBody.mVisaStatus + '<#$>' :  '';
  const mJobTitle = reqBody.mJobTitle ? reqBody.mJobTitle + '<#$>' :  '';
  const mCurrClient = reqBody.mCurrClient ? reqBody.mCurrClient + '<#$>' :  '';
  const mPrevClient = reqBody.mPrevClient ? reqBody.mPrevClient :  '';
  const mSearchStr = reqBody.name + '<#$>' + mVisaStatus + mMobNum + mEmail + mJobTitle + mCurrClient + mPrevClient;
  return {
    _id: uuidv4(),
    idSeq: {
      seq: curUtc.currUTCYear + curUtc.currUTCMnt + curUtc.currUTCDay,
      year: curUtc.currUTCYear,
      month: curUtc.currUTCMnt,
      day: curUtc.currUTCDay
    },
    b2b: tData.b2b,
    b2bName: tData.bn,
    b2bCode: tData.bc,

    refType: reqBody.refType,
    refByUser: reqBody.refByUser,
    refByUID: reqBody.refByUID,
    refByName: reqBody.refByName,

    org: reqBody.org,
    orgName: reqBody.orgName,
    orgCode: reqBody.orgCode,
    orgs: reqBody.org ? [reqBody.org] : [],
    orgNames: reqBody.orgName ? [reqBody.orgName] : [],
    obId: reqBody.obId,
    obName: reqBody.obName,
    obCode: reqBody.obCode,
    obIds: reqBody.obIds && reqBody.obIds.length ? reqBody.obIds : (reqBody.obId ? [reqBody.obId] : []),
    obNames: reqBody.obNames && reqBody.obNames.length ? reqBody.obNames : (reqBody.obName ? [reqBody.obName] : []),
    team: reqBody.team,
    tName: reqBody.tName,
    tCode: reqBody.tCode,
    teams: reqBody.teams || (reqBody.team ? [reqBody.team] : []),
    tNames: reqBody.tNames || (reqBody.tName ? [reqBody.tName] : []),
    searchStr,
    mSearchStr,

    report: reqBody.report,
    rprtName: reqBody.rprtName,
    rprtPrimary: reqBody.rprtPrimary,
    pReports: reqBody.pReports,

    euUser: reqBody._id,
    euName: reqBody.name,
    euMobCcNum: reqBody.mobCcNum,
    euEmID: reqBody.emID,
    euUID: reqBody.refUID,
    euPrimary: reqBody.myPrimary,

    leadId,
    wStatus: reqBody.workStatus, // reqBody?.iFrom == 'Offer Letter' ? reqBody.workStatus == 'In Job' ? reqBody.workStatus : reqBody.wStatus : reqBody.wStatus,

    notes: reqBody.notes || '',
    ofsVrfy: reqBody.ofsVrfy || false,
    ofsVrfyNotes: reqBody.ofsVrfyNotes || '',

    visaStatus: euWrkAuthData.visaStatus || '',
    tExp: euWrkExData.tExp,
    primSkills: euWrkExData.primSkills,
    wrkUrls: reqBody.wrkUrls || [],
    wrkAuthExpDtStr: euWrkAuthData.wrkAuthExpDtStr || '',
    usaNatID: reqBody.usaNatID || '',
    unidType: reqBody.unidType || '',
    unidExpDtStr: reqBody.unidExpDtStr || '',
    state, sCode, city, cityCode, 
    resState, resScode, resCity, resCitycode,
    jobTitle: euWrkExData.jobTitle,
    certificates,

    mVisaStatus: reqBody.mVisaStatus || '',  
    mEmail: reqBody.mEmail || '',
    mMobCc: reqBody.mMobCc || '',
    mMobNum: reqBody.mMobNum || '',
    mTexp: reqBody.mTexp || 0,
    mPrimSkills: reqBody.mPrimSkills || '',
    mCurrClient: reqBody.mCurrClient || '',
    mPrevClient: reqBody.mPrevClient || '',
    mWrkUrls: reqBody.mWrkUrls || [],
    mWrkAuthExpDtStr: reqBody.mWrkAuthExpDtStr || '',
    mUsaNatID: reqBody.mUsaNatID || '', 
    mUnidType: reqBody.mUnidType || '',
    mUnidExpDtStr: reqBody.mUnidExpDtStr || '',
    mState: reqBody.mState || '',
    mScode: reqBody.mScode || '',
    mResState: reqBody.mResState || '',
    mResScode: reqBody.mResScode || '',
    mJobTitle: reqBody.mJobTitle || '',
    mCertificates: reqBody.mCertificates || [],

    temp: [],
    ua: reqBody.ua,

    priority: reqBody.priority || '',

    cuType: uType,
    cUser: tData.iss,
    cuName: tData.fn + ' ' + tData.ln,
    cDate: curUtc.currUTCDtTm,
    cDtStr: curUtc.currUTCDtTmStr,
    uuType: uType,
    uUser: tData.iss,
    uuName: tData.fn + ' ' + tData.ln,
    uDate: curUtc.currUTCDtTm,
    uDtStr: curUtc.currUTCDtTmStr,
  };
}

const getLfcData = (data, tData) => {
  const curUtc = cs.currUTCObj();
  return {
    lid: data._id,
    ...data,
    _id: uuidv4(),

    cuType: uType,
    cUser: tData.iss,
    cuName: tData.fn + ' ' + tData.ln,
    cDate: curUtc.currUTCDtTm,
    cDtStr: curUtc.currUTCDtTmStr,
    uDate: curUtc.currUTCDtTm,
    uDtStr: curUtc.currUTCDtTmStr,
  }
}