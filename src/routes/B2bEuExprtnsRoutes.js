/**
 * Copyright (C) SkillworksIT Solutions Pvt Ltd - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by SkillworksIT <contact@skillworksit.com>, Aug 2024
 */

const beueCtrl = require('../controllers/B2bEuExprtnsCtrl');

module.exports.controller = (app) => {

  app.post('/ctpb2b/v1/eusr/consultant/exprtn/list', beueCtrl.getB2bEuExpirationsList);
  app.put('/ctpb2b/v1/eusr/consultant/exprtn/update/:recordId', beueCtrl.putB2bEuExpirationUpdate);
  app.put('/ctpb2b/v1/eusr/consultant/exprtn/vrfctn/update/:recordId', beueCtrl.putB2bEuExpirationVrfctnUpdate);
  app.post('/ctpb2b/v1/eusr/consultant/exprtn/list/by/user', beueCtrl.getB2bEuExprtnsListByUser);
  app.post('/ctpb2b/v1/eusr/consultant/exprtn/ids/list', beueCtrl.getB2bEuExprtnsIdsList);

};
