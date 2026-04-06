/**
 * Copyright (C) SkillworksIT Solutions Pvt Ltd - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by SkillworksIT <contact@skillworksit.com>, Aug 2024
 */

var { v4: uuidv4 } = require('uuid');
var moment = require('moment');

const {uType, aprvdSts, types} = require('../../consts/B2bEndUsersConsts.json');
const b2bEUExprtns = require('../../schemas/B2bEndUsersExprtns');
const b2bEUExprtnsLcs = require('../../schemas/B2bEndUsersExprtnsLcs');
const cs = require('../../services/CommonSrvc');

const getExpData = (type, cType) => {
  const sortQry = { $sort: { cDtStr: -1 } };
  const grpQry = {
    $group: { _id: "$uid", name: { $first: "$name" }, emID: { $first: "$emID" }, strDtStr: { $first: "$strDtStr" }, expDtStr: { $first: "$expDtStr" }, newObj: { $first: "$newObj" }, org: { $first: "$org" }, orgName: { $first: "$orgName" }, b2b: { $first: "$b2b" } }
  }
  const { start, end } = getDateRange(type, cType);
  const expDtStr = start && end ? { $gte: start, $lte: end } : {$lte: end };
  return [{ $match: { delFlag: false, type, expDtStr, isReSub: false } }, sortQry, grpQry ];
}

const setExpDatesData = (waD, prfD, adrsData) => {
  const usaAdrs = adrsData && adrsData?.length > 0 ? adrsData.find(item => item.adrsType == 'USA RES') : {};
  const nAdrs = adrsData && adrsData?.length > 0 ? adrsData.find(item => item.adrsType == 'USA ID') : {};
  const adrs = nAdrs && nAdrs._id ? nAdrs : usaAdrs;
  const addresD = setAddressData(adrs);
  const i94SrchStr = setI94SrchStr(waD);
  const visaSrchStr = setVisaSrchStr(waD);
  const psprtSrchStr = setPsprtSrchStr(waD);
  const wrkAthSrcStr = setWrkAuthSrchStr(waD)
  const unidSrchStr = setUnidSrchStr(prfD);
  const ssnNum = prfD.ssn ? prfD.ssn : '';
  const ssnSrchStr =  types[5] + '<#$>' + ssnNum;
  const i94 = { type: types[0], newObj: { name: '', num: waD.li94Num, strDt: '', expDt: waD.i94ExpDtStr, status: '', issPlace: '', docNum: '' }, searchStr: i94SrchStr };
  const visa = { type: types[1], newObj: { name: '', num: '', strDt: waD.visaStDtStr, expDt: waD.visaExpDtStr, status: waD.visaStatus, issPlace: '', docNum: '' }, searchStr: visaSrchStr };
  const psprt = { type: types[2], newObj: { name: '', num: waD.psprtNum, strDt: waD.psprtIssDtStr ? waD.psprtIssDtStr : '', expDt: waD.psprtExpDtStr, status: '', issPlace: waD.psprtIssPlace, docNum: waD.psprtDocNum }, searchStr: psprtSrchStr };
  const wrkAuth = { type: types[3], newObj: { name: '', num: '', strDt: waD.wrkAuthStrtDtStr, expDt: waD.wrkAuthExpDtStr, status: waD.visaStatus, issPlace: '', docNum: '', card: { name: '', num: waD.cardNum, strtDt: '', expDt: prfD.cardExpDt, status: '', issPlace: '', receiptNum: waD.cardRcptNum, uscisNum: waD.uscisNum, sevisNum: waD.sevisNum, position: waD.position } }, searchStr: wrkAthSrcStr };
  const unID = { type: types[4], newObj: { name: prfD.unidType, num: prfD.usaNatID, strDt: prfD.unidIssDtStr ? prfD.unidIssDtStr : '', expDt: prfD.unidExpDtStr ? prfD.unidExpDtStr : '', status: '', issPlace: '', docNum: '', ...addresD }, searchStr: unidSrchStr };
  const ssn = { type: types[5], newObj: { name: '', num: prfD.ssn, strDt: '', expDt: prfD.ssnExpDtStr, status: '', issPlace: '', docNum: '' }, searchStr: ssnSrchStr };
  return { ssn, unID, psprt, visa, i94, wrkAuth };
}

const endUsrExprnData = (reqBody, exprtnData, tData) => {
  const curUtc = cs.currUTCObj();
  const data = {
    _id: uuidv4(),

    uid: reqBody._id,
    b2b: tData.b2b,
    b2bName: tData.bn,
    b2bCode: tData.bc,

    org: reqBody.org,
    orgName: reqBody.orgName,
    orgCode: reqBody.orgCode,
    team: reqBody.team,
    tName: reqBody.tName,
    tCode: reqBody.tCode,
    teams: [reqBody.team],
    tNames: [reqBody.tName],

    report: reqBody.report,
    rprtName: reqBody.rprtName,
    rprtPrimary: reqBody.rprtPrimary,
    pReports: reqBody.pReports,

    ua: reqBody.ua,

    name: reqBody.name,
    mobCcNum: reqBody.mobCcNum,
    emID: reqBody.emID,
    refUID: reqBody.refUID,
    myPrimary: reqBody.myPrimary,

    isVrfd: true,

    ...exprtnData,
    status: reqBody.iStatus,

    strDtStr: exprtnData?.newObj?.strDt,
    expDtStr: exprtnData?.newObj?.expDt,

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
  const euExprtns = new b2bEUExprtns(data);
  const euExprtnsLc = new b2bEUExprtnsLcs({...data, _id: uuidv4(), euExprtn: data._id});
  return {euExprtns, euExprtnsLc};
}

const getExpirationList = (reqBody, tData) => {
  const accesD = tData.ut != 'Employee' ? {} : { 'pReports': tData.iss };
  const qry = { ...accesD, type: reqBody.type, status: 'Submitted', b2b: tData.b2b, delFlag: false };
  const sort = { cDtStr: -1 };
  return {qry, sort};
}

const updateEndUsrExprtnData = (reqBody, _id, tData) => {
  const curUtc = cs.currUTCObj();
  const query = { _id, b2b: tData.b2b, delFlag: false };
  const upObj = {
    newObj: reqBody.newObj,
    oldObj: reqBody.oldObj,

    strDtStr: reqBody.strDtStr,
    expDtStr: reqBody.expDtStr,

    searchStr: reqBody.searchStr,

    uuType: uType, uUser: tData.iss,
    uuName: tData.fn + ' ' + tData.ln,
    uDate: curUtc.currUTCDtTm,
    uDtStr: curUtc.currUTCDtTmStr
  }
  return { query, upObj };
}
const setEuExprtnsLcData = (data, tData) => {
  const curUtc = cs.currUTCObj();
  const eueLcObj = {
    ...data,
    _id: uuidv4(), euExprtn: data._id,

    cuType: uType, cUser: tData.iss,
    cuName: tData.fn + ' ' + tData.ln,
    cDate: curUtc.currUTCDtTm,
    cDtStr: curUtc.currUTCDtTmStr
  };
  return new b2bEUExprtnsLcs(eueLcObj);
}

const updateEndUsrExprtnVrfctnData = (_id, tData) => {
  const curUtc = cs.currUTCObj();
  const query = { _id, delFlag: false, b2b: tData.b2b };
  const upObj = {
    isVrfd: true,
    status: aprvdSts,

    uuType: uType, uUser: tData.iss,
    uuName: tData.fn + ' ' + tData.ln,
    uDate: curUtc.currUTCDtTm,
    uDtStr: curUtc.currUTCDtTmStr
  }
  return { query, upObj };
}

const updateWrkAuthData = (data, tData) => {
  const curUtc = cs.currUTCObj();
  const query = { uid: data.uid, delFlag: false, b2b: tData.b2b };
  const newObj = data.newObj;
  const upObj = {
    ...newObj,
    visaStatus: newObj.status, 
    wrkAuthStrtDtStr: newObj.strDt,
    wrkAuthExpDtStr: newObj.expDt,
    wrkAuthStrtDt: newObj.strDt,
    wrkAuthExpDt: newObj.expDt,
    uuType: uType, uUser: tData.iss,
    uuName: tData.fn + ' ' + tData.ln,
    uDate: curUtc.currUTCDtTm,
    uDtStr: curUtc.currUTCDtTmStr
  }
  return { query, upObj };
}

const updateSsnData = (data, tData) => {
  const curUtc = cs.currUTCObj();
  const query = { uid: data.uid, delFlag: false, b2b: tData.b2b };
  const newObj = data.newObj;
  const upObj = {
    ssn : newObj.num,
    ssnExpDt : newObj.expDt, 
    ssnExpDtStr: newObj.expDt,

    uuType: uType, uUser: tData.iss,
    uuName: tData.fn + ' ' + tData.ln,
    uDate: curUtc.currUTCDtTm,
    uDtStr: curUtc.currUTCDtTmStr
  }
  return { query, upObj };
}

const getExpirationListByUser = (reqBody, type, tData) => {
  const curUtc = cs.currUTCObj();
  const expDate = type == 'User' ? { expDtStr: {$gte: curUtc.currUTCDtTmStr} } : {};
  const idsType = type == 'Ids' && reqBody.type ? { type: reqBody.type } : {};
  const accesD = tData.ut != 'Employee' ? {} : { 'pReports': tData.iss };
  const searchStr = reqBody.searchStr ?  reqBody.searchStr : '';
  const query = {
    ...accesD, uid: reqBody.uid, b2b: tData.b2b, delFlag: false, ...expDate, ...idsType,
    $or: [
      { 'searchStr': { $regex: searchStr, $options: 'i' } },
    ]
  };
  const sort = {expDtStr : -1};
  return {query, sort};
}

const getExpirationListByAggQuery = (reqBody, tData) => {
  const accesD = tData.ut != 'Employee' ? {} : { 'pReports': tData.iss };
  return [
    {$match: { uid: reqBody.uid, ...accesD }},
    {$sort: { uDtStr: -1 }},
    {$group: {
      _id: "$type",
      latest: { $first: { "_id": "$_id", 'newObj': "$newObj", "cDtStr": "$cDtStr", "uDtStr": "$uDtStr", "type": "$type", "status": "$status" } }
    }}
  ];
}

module.exports = {
  getExpData, setExpDatesData, endUsrExprnData, getExpirationList, updateEndUsrExprtnData, setEuExprtnsLcData, updateEndUsrExprtnVrfctnData,
  updateWrkAuthData, updateSsnData, getExpirationListByUser, getExpirationListByAggQuery
};

const setAddressData = (adrsData) => {
  return {
    hNum: adrsData.hNum,
    area: adrsData.area || '',
    aLocality: adrsData.aLocality || '',
    zip: adrsData.zip || '',
    state: adrsData.state,
    sCode: adrsData.sCode,
    city: adrsData.city,
    cityCode: adrsData.cityCode || '',
    country: adrsData.country,
    cCode: adrsData.cCode,
  }
}

const setI94SrchStr = (waD) => {
  const i94Num = waD.li94Num ? waD.li94Num + '<#$>': '';
  const i94SrchStr = types[0] + '<#$>' + i94Num;
  return i94SrchStr
}

const setVisaSrchStr = (waD) => {
  const visaStatus = waD.visaStatus ? waD.visaStatus + '<#$>' : '';
  const visaSrchStr = types[1] + '<#$>' +  visaStatus;
  return visaSrchStr
}

const setPsprtSrchStr = (waD) => {
  const psprtNum = waD.psprtNum ? waD.psprtNum + '<#$>' : '';
  const psprtIssPlace = waD.psprtIssPlace ? waD.psprtIssPlace + '<#$>': '';
  const psprtDocNum = waD.psprtDocNum ? waD.psprtDocNum + '<#$>': '';
  const psprtSrchStr = types[2] + '<#$>' + psprtNum + psprtIssPlace + psprtDocNum;
  return psprtSrchStr
}

const setWrkAuthSrchStr = (waD) => {;
  const cardNum = waD.cardNum ? waD.cardNum + '<#$>': '';
  const cardRcptNum = waD.cardRcptNum ? waD.cardRcptNum + '<#$>': '';
  const uscisNum = waD.uscisNum ? waD.uscisNum + '<#$>': '';
  const sevisNum = waD.sevisNum ? waD.sevisNum + '<#$>': '';
  const position = waD.position ? waD.position + '<#$>': '';
  const wrkAthSrcStr = types[3] + '<#$>' + cardNum + cardRcptNum + uscisNum + sevisNum + position;
  return wrkAthSrcStr
}

const setUnidSrchStr = (prfD) => {
  const unidType = prfD.unidType ? prfD.unidType + '<#$>' : '';
  const usaNatID = prfD.usaNatID ? prfD.usaNatID + '<#$>' : '';
  const unidSrchStr = types[4] + '<#$>' + unidType + usaNatID;
  return unidSrchStr
}

const getDateRange = (type, cType) => {
  let start = ''; end = '';
  if (cType == 'Monthly') {
    start = type == 'Passport' ? moment().add(3, 'months').format('YYYY-MM-DD') : moment().add(1, 'months').format('YYYY-MM-DD');
    end = type == 'Passport' ? moment().add(6, 'months').format('YYYY-MM-DD') : moment().add(4, 'months').format('YYYY-MM-DD');
  } else if (cType == 'Weekly') {
    if (type == 'Passport') {
      start = moment().add(2, 'months').format('YYYY-MM-DD');
      end = moment().add(3, 'months').format('YYYY-MM-DD');
    } else if (type == 'USid') {
      end = moment().add(2, 'months').format('YYYY-MM-DD');
    } else {
      start = moment.utc().format('YYYY-MM-DD');
      end = moment().add(30, 'days').format('YYYY-MM-DD');
    }
  } else {
    end = moment().add(15, 'days').format('YYYY-MM-DD');
  }
  return { start, end }
};

