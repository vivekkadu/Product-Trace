"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const product_routes_1 = __importDefault(require("./modules/product/product.routes"));
const batch_routes_1 = __importDefault(require("./modules/batch/batch.routes"));
const event_routes_1 = __importDefault(require("./modules/event/event.routes"));
const router = (0, express_1.Router)();
router.use('/products', product_routes_1.default);
router.use('/batches', batch_routes_1.default);
router.use('/events', event_routes_1.default);
exports.default = router;
