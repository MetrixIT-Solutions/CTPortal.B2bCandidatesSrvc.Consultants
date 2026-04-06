/**
 * Copyright (C) SkillworksIT Solutions Pvt Ltd - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by SkillworksIT <contact@skillworksit.com>, Aug 2024
 */

var { v4: uuidv4 } = require('uuid');
const config = require('config');
const moment = require('moment');

const cs = require('../../services/CommonSrvc');
const {uType, ssnData, mpType, openStatus, aprvdSts} = require('../../consts/B2bEndUsersConsts.json');
const {strObj} = require('../../consts/dbcoll.json');
const bEus = require('../../schemas/B2BEndUsers');
const bEuSsns = require('../../schemas/B2BEndUsersSsns');
const bEuSsnsClsd = require('../../schemas/B2BEndUsersSsnsClsd');
const bEuCerts = require('../../schemas/B2BEndUsersCerts');
const bEuEds = require('../../schemas/B2BEndUsersEds');
const bEuPrf = require('../../schemas/B2BEndUsersProfiles');
const bEuWrkAuths = require('../../schemas/B2BEndUsersWrkAuths');
const bEuWrkExps = require('../../schemas/B2BEndUsersWrkExps');

const b2bEUsersAm = require('../../schemas/B2BEndUsersAm');
const b2bEUsersAz = require('../../schemas/B2BEndUsersAz');
const b2bEUsersBm = require('../../schemas/B2BEndUsersBm');
const b2bEUsersBz = require('../../schemas/B2BEndUsersBz');
const b2bEUsersC = require('../../schemas/B2BEndUsersC');
const b2bEUsersD = require('../../schemas/B2BEndUsersD');
const b2bEUsersE = require('../../schemas/B2BEndUsersE');
const b2bEUsersF = require('../../schemas/B2BEndUsersF');
const b2bEUsersG = require('../../schemas/B2BEndUsersG');
const b2bEUsersH = require('../../schemas/B2BEndUsersH');
const b2bEUsersIquvxyz = require('../../schemas/B2BEndUsersIquvxyz');
const b2bEUsersJm = require('../../schemas/B2BEndUsersJm');
const b2bEUsersJz = require('../../schemas/B2BEndUsersJz');
const b2bEUsersKm = require('../../schemas/B2BEndUsersKm');
const b2bEUsersKz = require('../../schemas/B2BEndUsersKz');
const b2bEUsersL = require('../../schemas/B2BEndUsersL');
const b2bEUsersMm = require('../../schemas/B2BEndUsersMm');
const b2bEUsersMz = require('../../schemas/B2BEndUsersMz');
const b2bEUsersNo = require('../../schemas/B2BEndUsersNo');
const b2bEUsersP = require('../../schemas/B2BEndUsersP');
const b2bEUsersR = require('../../schemas/B2BEndUsersR');
const b2bEUsersSm = require('../../schemas/B2BEndUsersSm');
const b2bEUsersSz = require('../../schemas/B2BEndUsersSz');
const b2bEUsersT = require('../../schemas/B2BEndUsersT');
const b2bEUsersW = require('../../schemas/B2BEndUsersW');
const b2bEUsersNum = require('../../schemas/B2BEndUsersNum');
const eiArr = [b2bEUsersAm, b2bEUsersAz, b2bEUsersBm, b2bEUsersBz, b2bEUsersC, b2bEUsersD, b2bEUsersE, b2bEUsersF, b2bEUsersG, b2bEUsersH, b2bEUsersIquvxyz, b2bEUsersJm, b2bEUsersJz, b2bEUsersKm, b2bEUsersKz, b2bEUsersL, b2bEUsersMm, b2bEUsersMz, b2bEUsersNo, b2bEUsersP, b2bEUsersR, b2bEUsersSm, b2bEUsersSz, b2bEUsersT, b2bEUsersW, b2bEUsersNum];

const cnsltntsListObj = (reqBody, tData) => {
  const searchStr = reqBody.searchStr || '';
  const uStatus = reqBody.status ? {uStatus : reqBody.status}: {uStatus : {$ne: openStatus}};
  const wStatus = reqBody.wStatus && reqBody.wStatus.length ? {wStatus: {$in: reqBody.wStatus}} : {}
  const pReports = ((tData.ur == 'HR Manager' || tData.ur == 'HR Executive') || (reqBody?.ur == 'HR Manager' || reqBody?.ur == 'HR Executive')) ? {} : tData.ut != 'Employee' ? (reqBody.report ? {pReports: {$in : [reqBody.report]}} : {}): {pReports: {$in : [tData.iss]}};
  const team = reqBody.team && reqBody.team.length ? {team: {$in: reqBody.team}} : {};
  const org = tData.ut != 'App' ? {org: tData.org} : {};
  return {
    delFlag: false,
    b2b: tData.b2b,
    ...uStatus,
    ...wStatus,
    ...pReports,
    ...team,
    ...org,
    $or: [
      { 'orgName': { $regex: searchStr, $options: 'i' } },
      { 'name': { $regex: searchStr, $options: 'i' } },
      { 'mobNum': { $regex: searchStr, $options: 'i' } },
      { 'emID': { $regex: searchStr, $options: 'i' } },
      { 'refUID': { $regex: searchStr, $options: 'i' } },
    ]
  };
}

const getCnsltDataByMail = (reqBody, tData) => {
  return { delFlag: false, b2b: tData.b2b, myPrimary: reqBody.myPrimary };
}

const getSsnDataByUser = (reqBody) => {
  return { delFlag: false, uid: reqBody._id };
}

const createCnsltntObj = (reqBody, tData) => {
  const obj = setCreateCnstlntData(reqBody, '', tData);
  const data = new bEus(obj);
  return data;
}

const b2bEuSsnCreate = (usrObj, atoken, devInfo) => {
  const ssnObj = getb2bSsnCreateData(usrObj, atoken, devInfo);
  const ssnData = new bEuSsns(ssnObj);
  const ssncData = new bEuSsnsClsd(ssnObj);
  return { ssnData, ssncData };
}

const getConsultantViewAgg = (_id, tData) => {
  const query = setConsultantAggObj(_id, tData);
  return query;
}

const postB2bCnsltntDelete = (_id, reqBody, tData) => {
  const curUtc = cs.currUTCObj();
  const delDtTm = moment.utc().format('YYYYMMDDHHmmss');

  const query = {_id, b2b: tData.b2b};

  const deleteObj = {
    myPrimary: reqBody.myPrimary + '_DEL_' + delDtTm,
    refUID: reqBody.userId + '_DEL_' + delDtTm,
    delFlag: true,

    uuType: uType,
    uUser: tData.iss,
    uuName: tData.fn + ' ' + tData.ln,
    uDate: curUtc.currUTCDtTm,
    uDtStr: curUtc.currUTCDtTmStr
  };

  return { query, deleteObj };
}

const getMailData = (_id, emID) => {
  return { _id, emID, delFlag: false }
}

const postB2bCnstsStatusUpdate = (_id, reqBody, tData) => {
  const curUtc = cs.currUTCObj();
  const query = { _id, delFlag: false };

  const updateObj = {
    uStatus: reqBody.status,

    uuType: uType,
    uUser: tData.iss,
    uuName: tData.fn + ' ' + tData.ln,
    uDate: curUtc.currUTCDtTm,
    uDtStr: curUtc.currUTCDtTmStr,
  };

  return { query, updateObj };
}

const putB2BCnstsPwsdChange = (reqBody, passobj, tData) => {
  const query = { _id: reqBody.recordid, delFlag: false };
  const updateObj = editB2BcnsntsPassWordChange(passobj, tData);
  return { query, updateObj };
}

const euiQry = (_id, tData) => {
  return { _id, b2b: tData.b2b, delFlag: false };
}

const endUsrClnData = (reqBody, tData) => {
  // const uid = reqBody.emID ? reqBody.emID.substring(0, 2) : null;
  // const uc = strObj[uid] || strObj[reqBody.emID[0]] || 25;
  // let data = setCreateCnstlntData(reqBody, uc, tData);
  // data['uStatus'] = ssnData.active;
  // data['wStatus'] = aprvdSts;
  return new eiArr[reqBody.ucNum](reqBody);
}

const endUsrData = (reqBody, tData) => {
  const uid = reqBody.emID ? reqBody.emID.substring(0, 2) : null;
  const uc = strObj[uid] || strObj[reqBody.emID[0]] || 25;
  return setEndUsrData(reqBody, uc, tData);
}

const endUsrAdrsData = (adrsData, euInv, tData) => {
  return setAdrsData(adrsData, euInv, tData);
}

const endUsrCertsData = (reqBody, euInv, tData) => {
  const data = setEndUsrCertsData(reqBody, euInv, tData);
  return new bEuCerts(data);
}

const endUsrEdsData = (reqBody, euInv, tData) => {
  const data = setEndUsrEdsData(reqBody, euInv, tData);
  return new bEuEds(data);
}

const endUsrWrkAuthData = (reqBody, euInv, tData) => {
  const data = setEndUsrWrkAuthData(reqBody, euInv, tData);
  return new bEuWrkAuths(data);
}

const endUsrWrkExpData = (reqBody, euInv, tData) => {
  const data = setEndUsrWrkExpData(reqBody, euInv, tData);
  return new bEuWrkExps(data);
}

const endUsrPrfData = (reqBody, tData) => {
  const data = setEndUsrPrfData(reqBody, tData);
  return new bEuPrf(data);
}

const usrData = (uid, tData) => {
  return {delFlag: false, b2b: tData.b2b, uid};
}

module.exports = {
  cnsltntsListObj, getCnsltDataByMail, getSsnDataByUser, createCnsltntObj,
  b2bEuSsnCreate, getConsultantViewAgg, postB2bCnsltntDelete, getMailData, postB2bCnstsStatusUpdate,
  putB2BCnstsPwsdChange, euiQry, endUsrData, endUsrClnData, endUsrAdrsData, endUsrCertsData, endUsrEdsData,
  endUsrWrkAuthData, endUsrWrkExpData, endUsrPrfData, usrData
};

const setCreateCnstlntData = (reqBody, ucNum, tData) => {
  const curUtc = cs.currUTCObj();
  return {
    _id: reqBody._id || uuidv4(),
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
    team: reqBody.team,
    tName: reqBody.tName,
    tCode: reqBody.tCode,

    name: reqBody.name,
    sName: reqBody.sName,
    fName: reqBody.fName,
    lName: reqBody.lName,
    mobCc: reqBody.mobCc,
    mobNum: reqBody.mobNum,
    mobCcNum: reqBody.mobCcNum,
    emID: reqBody.emID,
    refUID: reqBody.refUID,
    myPrimary: reqBody.myPrimary,
    mpType,
    mpVerifyFlag: false,
    ucNum: ucNum || 25,
    uStatus: reqBody.iStatus,
    wStatus: reqBody.iStatus,

    report: reqBody.report,
    rprtName: reqBody.rprtName,
    rprtPrimary: reqBody.rprtPrimary,
    pReports: reqBody.pReports,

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

const getb2bSsnCreateData = (usrObj, atoken, devInfo) => {
  const currentUTC = cs.currUTCObj();
  return {
    _id: atoken,
    uid: usrObj._id,
    atoken,
    euPrimary: usrObj.myPrimary, 

    atStatus: ssnData.active,
    at: ssnData.at,
    dt: devInfo.deviceType,
    dos: devInfo.osName,
    dosv : devInfo.osVersion,
    dvndr: devInfo.mobileVendor || '',
    dmodel: devInfo.mobileModel || '',
    duId: devInfo.duId || '',
    ma: devInfo.ma || '',
    ipa: devInfo.ip,
    ipv: 'ipV4',
    bn: devInfo.browserName,
    bv: devInfo.browserVersion,
    ua: devInfo.ua,
    ip: devInfo,

    cuType: usrObj.cuType,
    cUser: usrObj.cUser,
    cuName: usrObj.cuName,
    cDate: currentUTC.currUTCDtTm,
    cDtStr: currentUTC.currUTCDtTmStr,
    uuType: usrObj.uuType,
    uUser: usrObj.uUser,
    uuName: usrObj.uuName,
    uDate: currentUTC.currUTCDtTm,
    uDtStr: currentUTC.currUTCDtTmStr,
  };
}

const editB2BcnsntsPassWordChange = (logPswdObj, tData) => {
  const curUtc = cs.currUTCObj();

  return {
    logPswd: logPswdObj.strHash,
    logPswdLav: logPswdObj.salt,

    uuType: uType,
    uUser: tData.iss,
    uuName: tData.fn + ' ' + tData.ln,
    uDate: curUtc.currUTCDtTm,
    uDtStr: curUtc.currUTCDtTmStr,
  };
}

const setEndUsrData = (reqBody, ucNum, tData) => {
  const curUtc = cs.currUTCObj();

  return  {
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
    team: reqBody.team,
    tName: reqBody.tName,
    tCode: reqBody.tCode,

    name: reqBody.name,
    sName: reqBody.sName,
    fName: reqBody.fName,
    lName: reqBody.lName,
    mobCc: reqBody.mobCc,
    mobNum: reqBody.mobNum,
    mobCcNum: reqBody.mobCcNum,
    emID: reqBody.emID,
    refUID: reqBody.refUID,
    myPrimary: reqBody.myPrimary,
    ucNum,
    uStatus: ssnData.active,
    wStatus: reqBody.workStatus,
    report: reqBody.report,
    rprtName: reqBody.rprtName,
    rprtPrimary: reqBody.rprtPrimary,
    pReports: reqBody.pReports,

    uuType: uType,
    uUser: tData.iss,
    uuName: tData.fn + ' ' + tData.ln,
    uDate: curUtc.currUTCDtTm,
    uDtStr: curUtc.currUTCDtTmStr
  };
}


const setAdrsData = (adrsArr, euInv, tData) => {
  let arr = [];
  for (let i = 0; i < adrsArr.length; i++) {
    const data = adrsArr[i];
    const adrsData = setEndUsrAdrsData(data, euInv, tData);
    arr.push(adrsData);
  }
  return arr
}
const setEndUsrAdrsData = (reqBody, euInv, tData) => {
  const curUtc = cs.currUTCObj();

  return {
    _id: reqBody._id,
    idSeq: reqBody.idSeq,
    uid: reqBody.uid,
    b2b: reqBody.b2b,
    b2bName: reqBody.b2bName,
    b2bCode: reqBody.b2bCode,
    org: reqBody.org || '',
    orgName: reqBody.orgName || '',
    orgCode: reqBody.orgCode || '',
    orgs: reqBody.org ? [reqBody.org] : [],
    orgNames: reqBody.orgName ? [reqBody.orgName] : [],
    obId: reqBody.obId || '',
    obName: reqBody.obName || '',
    obCode: reqBody.obCode || '',
    team: euInv.team || '',
    tName: euInv.tName || '',
    tCode: euInv.tCode || '',
    adrsType: reqBody.adrsType,
    adrsName: reqBody.adrsName || '',
    hNum: reqBody.hNum,
    area: reqBody.area,
    aLocality: reqBody.aLocality || '',
    zip: reqBody.zip,
    city: reqBody.city,
    cityCode: reqBody.cityCode || '',
    state: reqBody.state,
    sCode: reqBody.sCode,
    country: reqBody.country,
    cCode: reqBody.cCode,
    plusCode: reqBody.plusCode || {},
    geocoordinates: reqBody.geocoordinates,
    cuType: uType,
    cUser: tData.iss,
    cuName: tData.fn + ' ' + tData.ln,
    cDate: curUtc.currUTCDtTm,
    cDtStr: curUtc.currUTCDtTmStr,
    uuType: uType,
    uUser: tData.iss,
    uuName: tData.fn + ' ' + tData.ln,
    uDate: curUtc.currUTCDtTm,
    uDtStr: curUtc.currUTCDtTmStr
  };
}

const setEndUsrCertsData = (reqBody, euInv, tData) => {
  const curUtc = cs.currUTCObj();

  return {
    _id: reqBody._id,
    idSeq: reqBody.idSeq,
    uid: reqBody.uid,
    b2b: reqBody.b2b,
    b2bName: reqBody.b2bName,
    b2bCode: reqBody.b2bCode,
    org: reqBody.org || '',
    orgName: reqBody.orgName || '',
    orgCode: reqBody.orgCode || '',
    orgs: reqBody.org ? [reqBody.org] : [],
    orgNames: reqBody.orgName ? [reqBody.orgName] : [],
    obId: reqBody.obId || '',
    obName: reqBody.obName || '',
    obCode: reqBody.obCode || '',
    team: euInv.team || '',
    tName: euInv.tName || '',
    tCode: euInv.tCode || '',
    cName: reqBody.cName,
    cSpec: reqBody.cSpec,
    cBy: reqBody.cBy,
    cDt: reqBody.cDt || '',
    cAbt: reqBody.cAbt || '',
    cuType: uType,
    cUser: tData.iss,
    cuName: tData.fn + ' ' + tData.ln,
    cDate: curUtc.currUTCDtTm,
    cDtStr: curUtc.currUTCDtTmStr,
    uuType: uType,
    uUser: tData.iss,
    uuName: tData.fn + ' ' + tData.ln,
    uDate: curUtc.currUTCDtTm,
    uDtStr: curUtc.currUTCDtTmStr
  };
}

const setEndUsrEdsData = (reqBody, euInv, tData) => {
  const curUtc = cs.currUTCObj();

  return {
    _id: reqBody._id,
    idSeq: reqBody.idSeq,
    uid: reqBody.uid,
    b2b: reqBody.b2b,
    b2bName: reqBody.b2bName,
    b2bCode: reqBody.b2bCode,
    org: reqBody.org || '',
    orgName: reqBody.orgName || '',
    orgCode: reqBody.orgCode || '',
    orgs: reqBody.org ? [reqBody.org] : [],
    orgNames: reqBody.orgName ? [reqBody.orgName] : [],
    obId: reqBody.obId || '',
    obName: reqBody.obName || '',
    obCode: reqBody.obCode || '',
    team: euInv.team || '',
    tName: euInv.tName || '',
    tCode: euInv.tCode || '',
    degree: reqBody.degree,
    dSpcl: reqBody.dSpcl,
    noi: reqBody.noi,
    dYear: reqBody.dYear,
    dMonth: reqBody.dMonth,
    dScore: reqBody.dScore || '',
    dSeq: reqBody.dSeq,

    cuType: uType,
    cUser: tData.iss,
    cuName: tData.fn + ' ' + tData.ln,
    cDate: curUtc.currUTCDtTm,
    cDtStr: curUtc.currUTCDtTmStr,
    uuType: uType,
    uUser: tData.iss,
    uuName: tData.fn + ' ' + tData.ln,
    uDate: curUtc.currUTCDtTm,
    uDtStr: curUtc.currUTCDtTmStr
  };
}

const setEndUsrWrkAuthData = (reqBody, euInv, tData) => {
  const curUtc = cs.currUTCObj();

  return {
    _id: reqBody._id,
    idSeq: reqBody.idSeq,
    uid: reqBody.uid,
    b2b: reqBody.b2b,
    b2bName: reqBody.b2bName,
    b2bCode: reqBody.b2bCode,
    org: reqBody.org || '',
    orgName: reqBody.orgName || '',
    orgCode: reqBody.orgCode || '',
    orgs: reqBody.org ? [reqBody.org] : [],
    orgNames: reqBody.orgName ? [reqBody.orgName] : [],
    obId: reqBody.obId || '',
    obName: reqBody.obName || '',
    obCode: reqBody.obCode || '',
    team: euInv.team || '',
    tName: euInv.tName || '',
    tCode: euInv.tCode || '',

    nationality: reqBody.nationality,
    psprtNum: reqBody.psprtNum,
    psprtIssDt: reqBody.psprtIssDt,
    psprtIssDtStr: reqBody.psprtIssDtStr,
    psprtExpDt: reqBody.psprtExpDt,
    psprtExpDtStr: reqBody.psprtExpDtStr,
    psprtIssPlace: reqBody.psprtIssPlace || '',
    psprtDocNum: reqBody.psprtDocNum,
    visaStatus: reqBody.visaStatus || '',
    visaStDt: reqBody.visaStDt || '',
    visaStDtStr: reqBody.visaStDtStr || '',
    visaExpDt: reqBody.visaExpDt || '',
    visaExpDtStr: reqBody.visaExpDtStr || '',
    empType: reqBody.empType || '',
    sevisNum: reqBody.sevisNum || '',
    cardNum: reqBody.cardNum || '',
    uscisNum: reqBody.uscisNum || '',
    cardExpDt: reqBody.cardExpDt || '',
    cardExpDtStr: reqBody.cardExpDtStr || '',
    cardRcptNum: reqBody.cardRcptNum || '',

    li94Num: reqBody.li94Num || '',
    i94ExpDt: reqBody.i94ExpDt || '',
    i94ExpDtStr: reqBody.i94ExpDtStr,
    wrkAuthStrtDt: reqBody.wrkAuthStrtDt || '',
    wrkAuthStrtDtStr: reqBody.wrkAuthStrtDtStr || '',
    wrkAuthExpDt: reqBody.wrkAuthExpDt || '',
    wrkAuthExpDtStr: reqBody.wrkAuthExpDtStr || '',

    position: reqBody.position || '', 
    initCardNum: reqBody.initCardNum || '', 
    receiptNum: reqBody.receiptNum || '', 

    cuType: uType,
    cUser: tData.iss,
    cuName: tData.fn + ' ' + tData.ln,
    cDate: curUtc.currUTCDtTm,
    cDtStr: curUtc.currUTCDtTmStr,
    uuType: uType,
    uUser: tData.iss,
    uuName: tData.fn + ' ' + tData.ln,
    uDate: curUtc.currUTCDtTm,
    uDtStr: curUtc.currUTCDtTmStr
  };
}

const setEndUsrWrkExpData = (reqBody, euInv, tData) => {
  const curUtc = cs.currUTCObj();

  return {
    _id: reqBody._id,
    idSeq: reqBody.idSeq,
    uid: reqBody.uid,
    b2b: reqBody.b2b,
    b2bName: reqBody.b2bName,
    b2bCode: reqBody.b2bCode,
    org: reqBody.org || '',
    orgName: reqBody.orgName || '',
    orgCode: reqBody.orgCode || '',
    obId: reqBody.obId || '',
    obName: reqBody.obName || '',
    obCode: reqBody.obCode || '',
    team: euInv.team || '',
    tName: euInv.tName || '',
    tCode: euInv.tCode || '',

    expYears: reqBody.expYears,
    expMonths: reqBody.expMonths,
    tExp: reqBody.tExp,
    jobTitle: reqBody.jobTitle,
    primSkills: reqBody.primSkills,
    primSkillsArr: reqBody.primSkillsArr,
    secSkills: reqBody.secSkills || '',
    secSkillsArr: reqBody.secSkillsArr || [],
    prfsSrm: reqBody.prfsSrm,
    healthIns: reqBody.healthIns,
    emps: reqBody.emps,

    cuType: uType,
    cUser: tData.iss,
    cuName: tData.fn + ' ' + tData.ln,
    cDate: curUtc.currUTCDtTm,
    cDtStr: curUtc.currUTCDtTmStr,
    uuType: uType,
    uUser: tData.iss,
    uuName: tData.fn + ' ' + tData.ln,
    uDate: curUtc.currUTCDtTm,
    uDtStr: curUtc.currUTCDtTmStr
  };
}

const setEndUsrPrfData = (data, tData) => {
  const curUtc = cs.currUTCObj();

  return {
    _id: uuidv4(),
    uid: data._id,
    b2b: data.b2b,
    b2bName: data.b2bName,
    b2bCode: data.b2bCode,

    refType: data.refType,
    refByUser: data.refByUser || '',
    refByUID: data.refByUID || '',
    refByName: data.refByName,

    name: data.name,
    sName: data.sName || '',
    fName: data.fName,
    lName: data.lName,
    mobCc: data.mobCc,
    mobNum: data.mobNum,
    mobCcNum: data.mobCcNum,
    emID: data.emID,
    refUID: data.refUID,
    myPrimary: data.myPrimary,
    mpType: data.mpType,
    altMobCc: data.altMobCc || '',
    altMobNum: data.altMobNum || '',
    altMobCcNum: data.altMobCcNum || '',
    altEmID: data.altEmID || '',
    dob: data.dob || '',
    dobStr: data.dobStr || '',
    gender: data.gender || '',
    wrkUrls: data.wrkUrls || [],
    ecPer: data.ecPer || '',
    ecRelt: data.ecRelt || '',
    ecNum: data.ecNum || '',
    ecEml: data.ecEml || '',
    empType: data.empType || '',
    ssn: data.ssn || '',
    ssnExpDt: data.ssnExpDt || '',
    ssnExpDtStr: data.ssnExpDtStr || '',
    mStatus: data.mStatus || '',
    unidType: data.unidType || '',
    usaNatID: data.usaNatID || '',
    unidIssDt: data.unidIssDt || '',
    unidIssDtStr: data.unidIssDtStr || '',
    unidExpDt: data.unidExpDt || '',
    unidExpDtStr: data.unidExpDtStr || '',
    isRes: data.isRes,
    uStatus: aprvdSts || '',
    mPin: data.mPin || '',
    mPinLav: data.mPinLav || '',
    logPswd: data.logPswd || '',
    logPswdLav: data.logPswdLav || '',
    otp: data.otp || '',
    otpLav: data.otpLav || '',
    mdTokens: data.mdTokens || [],
    wdTokens: data.wdTokens || [],
    pIcon: data.pIcon || '',
    piActualName: data.piActualName || '',
    piPath: data.piPath || '',

    cuType: uType,
    cUser: tData.iss,
    cuName: tData.fn + ' ' + tData.ln,
    cDate: curUtc.currUTCDtTm,
    cDtStr: curUtc.currUTCDtTmStr,
    uuType: uType,
    uUser: tData.iss,
    uuName: tData.fn + ' ' + tData.ln,
    uDate: curUtc.currUTCDtTm,
    uDtStr: curUtc.currUTCDtTmStr
  };
}
