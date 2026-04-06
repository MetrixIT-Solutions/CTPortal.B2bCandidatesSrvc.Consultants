/**
 * Copyright (C) SkillworksIT Solutions Pvt Ltd - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Skillworks IT <contact@skillworksit.com>, Aug 2024
 */

const b2bEuExpCtrl = require('../controllers/B2bExpCtrl');

module.exports.controller = (app) => {
  
  app.get('/ctpb2b/v1/eusr/exp/update', b2bEuExpCtrl.getExpData);
};

