/**
 * Copyright (C) SkillworksIT Solutions Pvt Ltd - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by SkillworksIT <contact@skillworksit.com>, Aug 2024
 */

const B2bLeadCtrl = require('../controllers/B2bLeadCtrl');

module.exports.controller = (app) => {

  app.get('/ctpb2b/v1/get/lead/data/:recordId', B2bLeadCtrl.getB2bLeadData);
  app.get('/ctpb2b/v1/eusr/lead/update', B2bLeadCtrl.getLeadsData);
  app.get('/ctpb2b/v1/eusr/lead/set-search/data', B2bLeadCtrl.setLeadsSearch);

};
