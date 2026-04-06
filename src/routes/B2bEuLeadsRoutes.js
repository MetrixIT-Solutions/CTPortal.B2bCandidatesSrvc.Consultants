/**
 * Copyright (C) SkillworksIT Solutions Pvt Ltd - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by SkillworksIT <contact@skillworksit.com>, Aug 2024
 */

const bEuLeadsCtrl = require('../controllers/B2bEuLeadsCtrl');

module.exports.controller = (app) => {

  app.post('/ctpb2b/v1/eusr/leads/list', bEuLeadsCtrl.getB2bEuLeadsList);
  app.put('/ctpb2b/v1/eusr/lead/status/update/:recordid', bEuLeadsCtrl.putB2bEuLeadStatusUpdate);
  app.post('/ctpb2b/v1/eusr/submission/leads/list', bEuLeadsCtrl.getB2bEuSubLeadsList);
  app.get('/ctpb2b/v1/eusr/lead/view/:recordid', bEuLeadsCtrl.getB2bEuLeadView);
  app.put('/ctpb2b/v1/eusr/lead/template/update/:recordid', bEuLeadsCtrl.putB2bEuLeadTemplateUpdate);
  app.get('/ctpb2b/v1/eusr/lead/history/list/:recordid', bEuLeadsCtrl.getB2bEuLeadHistoryList);
  app.post('/ctpb2b/v1/eusr/lead/priority/create/:recordId', bEuLeadsCtrl.postB2bLeadPriorityCreate);
  app.put('/ctpb2b/v1/eusr/lead/reassign/userarr/:recordId', bEuLeadsCtrl.postB2bLeadReasgnUsrArr);

  app.put('/ctpb2b/v1/eusr/profile/lead/update', bEuLeadsCtrl.putB2bLeadUpdate);

  app.post('/ctpb2b/v1/eusr/lead/team/:recordid', bEuLeadsCtrl.getB2bEuLeadTeam);

  app.post('/ctpb2b/v1/eusr/lead/template/count', bEuLeadsCtrl.postB2bEuLeadTempCount);
  app.post('/ctpb2b/v1/eusr/lead/template/approve', bEuLeadsCtrl.postB2bEuLeadTempApprove);
};
