/**
 * Copyright (C) SkillworksIT Solutions Pvt Ltd - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by SkillworksIT <contact@skillworksit.com>, Aug 2024
 */

const { apiServerStatus } = require('../controllers/B2bEndUsersCtrl');
const bEuCtrl = require('../controllers/B2bEndUsersCtrl');

module.exports.controller = (app) => {

  app.get('/', apiServerStatus);

  app.post('/ctpb2b/v1/eusr/consultants/list', bEuCtrl.getB2bCnsltntsList);
  app.post('/ctpb2b/v1/eusr/invite/consultant', bEuCtrl.postB2bInviteCnsltnt);
  app.get('/ctpb2b/v1/eusr/consultant/view/:recordid', bEuCtrl.getB2bConsultantView);

  app.delete('/ctpb2b/v1/eusr/consultant/delete/:recordId', bEuCtrl.postB2bCnsltntDelete);
  app.post('/ctpb2b/v1/eusr/consultants/password/link/:recordId', bEuCtrl.postB2bCnsltntResetPwdLink);
  app.put('/ctpb2b/v1/eusr/consultants/status/update/:recordId', bEuCtrl.postB2bCnsltntStatusUpdate);
  app.put('/ctpb2b/v1/eusr/consultants/password/update', bEuCtrl.postB2bCnsltntPasswordUpdate);
  app.post('/ctpb2b/v1/eusr/invite/info', bEuCtrl.postB2bEuInviteInfo);

};
