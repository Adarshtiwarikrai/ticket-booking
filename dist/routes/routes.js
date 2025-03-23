"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const auth_1 = require("../controller/auth");
const router = express_1.default.Router();
router.post('/login', auth_1.login);
router.post('/updatepassword', auth_1.updatepassword);
router.post('/newuser', auth_1.newuser);
router.post('/logout', auth_1.logout);
exports.default = router;
// {"location": "bhopal",
// "place": "db-city-mall",
// "seat": {
//   "3:30": {
//     "Executive": {
//       "price": 185,
//       "rows": {
//         "M": "...............",
//         "L": "......--...........",
//         "K": "......--...........",
//         "J": "......--...........",
//         "I": "......--...........",
//         "H": "......--...........",
//         "G": "......--...........",
//         "F": "....--........."
//       }
//     },
//     "Normal": {
//       "price": 185,
//       "rows": {
//         "E": "............",
//         "D": "............",
//         "C": "............",
//         "B": "............",
//         "A": "............"
//       }
//     }
//   },
//   "6:00": {
//     "Executive": {
//       "price": 185,
//       "rows": {
//         "M": "...............",
//         "L": "......--........",
//         "K": "......--...........",
//         "J": ".....--.........",
//         "I": "......--.......",
//         "H": "......--...........",
//         "G": "......--...........",
//         "F": "....--......"
//       }
//     },
//     "Normal": {
//       "price": 185,
//       "rows": {
//         "E": "............",
//         "D": "............",
//         "C": "............",
//         "B": "............",
//         "A": "............"
//       }
//     }
//   },
//   "9:30": {
//     "Executive": {
//       "price": 185,
//       "rows": {
//         "M": "..............",
//         "L": "......--...........",
//         "K": "......--..........",
//         "J": "......--........",
//         "I": "......--..........",
//         "H": "......--..........",
//         "G": "......--...........",
//         "F": "....--........."
//       }
//     },
//     "Normal": {
//       "price": 185,
//       "rows": {
//         "E": "..........",
//         "D": ".........",
//         "C": "..........",
//         "B": "...........",
//         "A": "............"
//       }
//     }
//   }
// }
// }
