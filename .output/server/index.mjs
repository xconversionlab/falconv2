globalThis.__nitro_main__ = import.meta.url;
import { a as toEventHandler, c as serve, i as defineLazyEventHandler, n as HTTPError, r as defineHandler, s as NodeResponse, t as H3Core } from "./_libs/h3+rou3+srvx.mjs";
import { i as withoutTrailingSlash, n as joinURL, r as withLeadingSlash, t as decodePath } from "./_libs/ufo.mjs";
import { promises } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";
// node_modules/nitro/dist/runtime/internal/route-rules.mjs
var headers = ((m) => function headersRouteRule(event) {
	for (const [key, value] of Object.entries(m.options || {})) event.res.headers.set(key, value);
});
// #nitro/virtual/public-assets-data
var public_assets_data_default = {
	"/falcon-wordmark.png": {
		"type": "image/png",
		"etag": "\"b452-TcZbqouDd1WOTcGidc0qCEiRTRA\"",
		"mtime": "2026-12-10T08:20:27.297Z",
		"size": 46162,
		"path": "../public/falcon-wordmark.png"
	},
	"/favicon.svg": {
		"type": "image/svg+xml",
		"etag": "\"230-6lTlAhYGsqwuoFZEM/8Y4+hzUKQ\"",
		"mtime": "2026-12-10T08:20:27.297Z",
		"size": 560,
		"path": "../public/favicon.svg"
	},
	"/manifest.webmanifest": {
		"type": "application/manifest+json",
		"etag": "\"2ab-moCNkIHgfwYiMUbDbeByA7AWbbQ\"",
		"mtime": "2026-12-10T08:20:27.298Z",
		"size": 683,
		"path": "../public/manifest.webmanifest"
	},
	"/falcon-logo.png": {
		"type": "image/png",
		"etag": "\"19b32-OFf3+WeRXZH/iDYQ7u3aU/9/e4k\"",
		"mtime": "2026-12-10T08:20:27.297Z",
		"size": 105266,
		"path": "../public/falcon-logo.png"
	},
	"/sw.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"a0-lr/kAFqAdmKcOwxkq8eA4Cqzhvs\"",
		"mtime": "2026-12-10T08:20:27.298Z",
		"size": 160,
		"path": "../public/sw.js"
	},
	"/og.jpg": {
		"type": "image/jpeg",
		"etag": "\"b4d5-DN9Q2K+qU1BIVPEFeg/nLXlrudw\"",
		"mtime": "2026-12-10T08:20:27.297Z",
		"size": 46293,
		"path": "../public/og.jpg"
	},
	"/icons/icon-192.png": {
		"type": "image/png",
		"etag": "\"490d-Ok08jbeQUR6FpgDnqOmE7KPPEHI\"",
		"mtime": "2026-12-10T08:20:27.294Z",
		"size": 18701,
		"path": "../public/icons/icon-192.png"
	},
	"/assets/ads-BQWGhA-d.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"12e7-ci1LQgnytgLhvsO8fOxrou2f3po\"",
		"mtime": "2026-12-10T08:20:24.917Z",
		"size": 4839,
		"path": "../public/assets/ads-BQWGhA-d.js"
	},
	"/assets/agency-C3in5Fba.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"184-rJzPMdhvcbRHu9+NC1W/me/yqfg\"",
		"mtime": "2026-12-10T08:20:24.917Z",
		"size": 388,
		"path": "../public/assets/agency-C3in5Fba.js"
	},
	"/assets/agency-panel-CRqI4TAc.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"24438-2zDoKzfdIvqcIhyIWCK/TPl9i/U\"",
		"mtime": "2026-12-10T08:20:24.917Z",
		"size": 148536,
		"path": "../public/assets/agency-panel-CRqI4TAc.js"
	},
	"/assets/calendar-C3AtEuNO.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f6-LGn6sJy+NYfRaUG0Ylx2qtFKuTg\"",
		"mtime": "2026-12-10T08:20:24.917Z",
		"size": 246,
		"path": "../public/assets/calendar-C3AtEuNO.js"
	},
	"/assets/category._slug-CPBGNi-o.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"89a-bWfsSmgiItnP+8Ym7HUaw96Q6JA\"",
		"mtime": "2026-12-10T08:20:24.917Z",
		"size": 2202,
		"path": "../public/assets/category._slug-CPBGNi-o.js"
	},
	"/assets/chats._id-rm95WaVL.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1018-ggCpJd1o+h/gOHEmrBTio2KI0x0\"",
		"mtime": "2026-12-10T08:20:24.918Z",
		"size": 4120,
		"path": "../public/assets/chats._id-rm95WaVL.js"
	},
	"/icons/icon-512.png": {
		"type": "image/png",
		"etag": "\"15086-0nIID+FiVLGz3lgYhhaBHX0vroM\"",
		"mtime": "2026-12-10T08:20:27.297Z",
		"size": 86150,
		"path": "../public/icons/icon-512.png"
	},
	"/assets/chats.index-DeN76dBn.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"7fe-QtVkfXuE4PuG7k4SlOUwYTElgUM\"",
		"mtime": "2026-12-10T08:20:24.917Z",
		"size": 2046,
		"path": "../public/assets/chats.index-DeN76dBn.js"
	},
	"/assets/account-DCsBxBuC.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"624b-SiKDdD6wR9lZfOCG6+7oDdcOkvE\"",
		"mtime": "2026-12-10T08:20:24.917Z",
		"size": 25163,
		"path": "../public/assets/account-DCsBxBuC.js"
	},
	"/assets/circle-check-aBARJgA5.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"a7-YNQzdyQSP/9jIDAAditsrS7OZvw\"",
		"mtime": "2026-12-10T08:20:24.917Z",
		"size": 167,
		"path": "../public/assets/circle-check-aBARJgA5.js"
	},
	"/assets/credit-card-Dxhz7poG.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"c4-fRx+j3yo0cYhP7jCfdKoN2Y/D/s\"",
		"mtime": "2026-12-10T08:20:24.918Z",
		"size": 196,
		"path": "../public/assets/credit-card-Dxhz7poG.js"
	},
	"/assets/crown-BLzNONLM.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"15f-I0evf6202goOebLxdso5P+207jM\"",
		"mtime": "2026-12-10T08:20:24.917Z",
		"size": 351,
		"path": "../public/assets/crown-BLzNONLM.js"
	},
	"/assets/check-FIT5-Jxl.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"71-pphhdgFtSbPOKY0VViLuDv/HgPk\"",
		"mtime": "2026-12-10T08:20:24.918Z",
		"size": 113,
		"path": "../public/assets/check-FIT5-Jxl.js"
	},
	"/assets/admin-DiYUXRli.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"65dd-hekY0XaS1GrQaroBK9jKcgM3EA0\"",
		"mtime": "2026-12-10T08:20:24.917Z",
		"size": 26077,
		"path": "../public/assets/admin-DiYUXRli.js"
	},
	"/assets/chats-BOI3FyQT.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"ae-1M55nk+lRXE/ZA4h3J+jeWKay6w\"",
		"mtime": "2026-12-10T08:20:24.917Z",
		"size": 174,
		"path": "../public/assets/chats-BOI3FyQT.js"
	},
	"/assets/estate_commercial_tower_1796890162598-CNQS76dQ.jpg": {
		"type": "image/jpeg",
		"etag": "\"f4a88-nybU7qKvX727ROmEI7NrEekatA4\"",
		"mtime": "2026-12-10T08:20:24.919Z",
		"size": 0xf4a88,
		"path": "../public/assets/estate_commercial_tower_1796890162598-CNQS76dQ.jpg"
	},
	"/assets/estate_modern_villa_1796890162539-B8RBg6ko.jpg": {
		"type": "image/jpeg",
		"etag": "\"e854a-4sDmI2PW7gaLWpWjUGtvy9Beyug\"",
		"mtime": "2026-12-10T08:20:24.920Z",
		"size": 951626,
		"path": "../public/assets/estate_modern_villa_1796890162539-B8RBg6ko.jpg"
	},
	"/assets/estate_land_plot_1796890164026-Bg8Otccs.jpg": {
		"type": "image/jpeg",
		"etag": "\"1036ce-0KOhQ6b2EJ8vKtzoxGGHkNuZgtw\"",
		"mtime": "2026-12-10T08:20:24.919Z",
		"size": 1062606,
		"path": "../public/assets/estate_land_plot_1796890164026-Bg8Otccs.jpg"
	},
	"/assets/heart-CGB6L9Ti.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"ea-F4tclBxGjJd1aN/U/uVZQSSZ7Ak\"",
		"mtime": "2026-12-10T08:20:24.918Z",
		"size": 234,
		"path": "../public/assets/heart-CGB6L9Ti.js"
	},
	"/assets/listing-card-yXczDoIP.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"109c-HscB/BFkgdqx7cnHhcq+UYTMesw\"",
		"mtime": "2026-12-10T08:20:24.917Z",
		"size": 4252,
		"path": "../public/assets/listing-card-yXczDoIP.js"
	},
	"/assets/listing._id-DCrUMBkF.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2b9d-LpWsICYAC7OslZHHATNtwcN36Jk\"",
		"mtime": "2026-12-10T08:20:24.918Z",
		"size": 11165,
		"path": "../public/assets/listing._id-DCrUMBkF.js"
	},
	"/assets/index-CIZzOfwl.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"73373-qgwahSQTj27MXeYjlY83E6d/yGY\"",
		"mtime": "2026-12-10T08:20:24.917Z",
		"size": 471923,
		"path": "../public/assets/index-CIZzOfwl.js"
	},
	"/assets/premium-lwYmamq_.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3605-mckhdBP8oW62xMobcSYuITK+lPU\"",
		"mtime": "2026-12-10T08:20:24.918Z",
		"size": 13829,
		"path": "../public/assets/premium-lwYmamq_.js"
	},
	"/assets/property._id-DyjWMoEo.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2625-mRhS7GQ8vCGYRKFlbN99jCc8cxs\"",
		"mtime": "2026-12-10T08:20:24.918Z",
		"size": 9765,
		"path": "../public/assets/property._id-DyjWMoEo.js"
	},
	"/assets/real-estate-BvSetYZ6.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"5423-lkHKqgYytDWW4Q9NRFojIM+Eg4Y\"",
		"mtime": "2026-12-10T08:20:24.918Z",
		"size": 21539,
		"path": "../public/assets/real-estate-BvSetYZ6.js"
	},
	"/assets/routes-Jz9XK5r_.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2668-SX81JW3Z5foIutHnlckhEGj1ZIA\"",
		"mtime": "2026-12-10T08:20:24.918Z",
		"size": 9832,
		"path": "../public/assets/routes-Jz9XK5r_.js"
	},
	"/assets/saved-B1jzJvez.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8a2-p/5vGyWNbx0HTVjAWd8RltzV/Uo\"",
		"mtime": "2026-12-10T08:20:24.918Z",
		"size": 2210,
		"path": "../public/assets/saved-B1jzJvez.js"
	},
	"/assets/search-CSFeoJLU.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"a3-n3vdkDyTHvumQ2G9HY44ijUdops\"",
		"mtime": "2026-12-10T08:20:24.918Z",
		"size": 163,
		"path": "../public/assets/search-CSFeoJLU.js"
	},
	"/assets/search-cCB3Vowj.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"217a-uIcdMPhD/rFriEDQ8HSoQPUWFJE\"",
		"mtime": "2026-12-10T08:20:24.918Z",
		"size": 8570,
		"path": "../public/assets/search-cCB3Vowj.js"
	},
	"/assets/flag-DCx-STA7.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"d0-+uL3J040hnngb6twwQkiDpLRoQQ\"",
		"mtime": "2026-12-10T08:20:24.918Z",
		"size": 208,
		"path": "../public/assets/flag-DCx-STA7.js"
	},
	"/assets/package-C_osKYEC.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"169-KF8sVxF1yW7MEIF8Ktym4SZDejs\"",
		"mtime": "2026-12-10T08:20:24.918Z",
		"size": 361,
		"path": "../public/assets/package-C_osKYEC.js"
	},
	"/assets/sell-CVChaMYv.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"276b-g/PwS9lELFxMrL7KJu7qVVJL8O8\"",
		"mtime": "2026-12-10T08:20:24.918Z",
		"size": 10091,
		"path": "../public/assets/sell-CVChaMYv.js"
	},
	"/assets/shield-DMfrTbAA.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"105-K2xdQJVFl422/NHclDAaYpBthic\"",
		"mtime": "2026-12-10T08:20:24.918Z",
		"size": 261,
		"path": "../public/assets/shield-DMfrTbAA.js"
	},
	"/assets/share-2-BzvBB951.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3f1-FeomwAwR2eE6vFtg2A0cqYxDxVI\"",
		"mtime": "2026-12-10T08:20:24.918Z",
		"size": 1009,
		"path": "../public/assets/share-2-BzvBB951.js"
	},
	"/assets/settings-CeV6_Vge.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"35d-ZCqZ7Q1cXP/ixdDLTwR17BbY/Rw\"",
		"mtime": "2026-12-10T08:20:24.918Z",
		"size": 861,
		"path": "../public/assets/settings-CeV6_Vge.js"
	},
	"/assets/seller._id-BO569HgO.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"5ed-jkXVqyfcyXc151PVAA7FOWWsTdI\"",
		"mtime": "2026-12-10T08:20:24.918Z",
		"size": 1517,
		"path": "../public/assets/seller._id-BO569HgO.js"
	},
	"/assets/handshake-BSMV-hqf.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1b3-TNBMKscweRSKboeaoCMx5JwjuUs\"",
		"mtime": "2026-12-10T08:20:24.917Z",
		"size": 435,
		"path": "../public/assets/handshake-BSMV-hqf.js"
	},
	"/assets/shield-check-Q4SREE5k.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"135-+qWgsI6QZomg9L/pGBIIjeSm8Xw\"",
		"mtime": "2026-12-10T08:20:24.918Z",
		"size": 309,
		"path": "../public/assets/shield-check-Q4SREE5k.js"
	},
	"/assets/sparkles-DIJhaawS.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1f1-rSPhB4eWr+2LsmMqWIdX7FG5HQE\"",
		"mtime": "2026-12-10T08:20:24.918Z",
		"size": 497,
		"path": "../public/assets/sparkles-DIJhaawS.js"
	},
	"/assets/falcon_agency_inspection_1796890164048-bN8a8jte.jpg": {
		"type": "image/jpeg",
		"etag": "\"a9d29-32JsHjL4T6fbfRgOLne/mEmGyHQ\"",
		"mtime": "2026-12-10T08:20:24.920Z",
		"size": 695593,
		"path": "../public/assets/falcon_agency_inspection_1796890164048-bN8a8jte.jpg"
	},
	"/assets/styles-DhKgaeYj.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"bb77-ES2kdfitA1e9Cn1efRrHQrO/PZY\"",
		"mtime": "2026-12-10T08:20:24.920Z",
		"size": 47991,
		"path": "../public/assets/styles-DhKgaeYj.css"
	},
	"/assets/trash-2-Bo8yoz63.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"19b-c9p4K/oa2SqzQpIqdOqtUustG9k\"",
		"mtime": "2026-12-10T08:20:24.918Z",
		"size": 411,
		"path": "../public/assets/trash-2-Bo8yoz63.js"
	},
	"/photos/bed.jpg": {
		"type": "image/jpeg",
		"etag": "\"45ab4-126ooNxoqLv5NxTlsIgri54K/Ao\"",
		"mtime": "2026-12-10T08:20:27.294Z",
		"size": 285364,
		"path": "../public/photos/bed.jpg"
	},
	"/photos/books.jpg": {
		"type": "image/jpeg",
		"etag": "\"1395a-oB4fbaULhjAkMeG20y8mbLy9UHE\"",
		"mtime": "2026-12-10T08:20:27.295Z",
		"size": 80218,
		"path": "../public/photos/books.jpg"
	},
	"/photos/camera.jpg": {
		"type": "image/jpeg",
		"etag": "\"16be8-iOYvAf+0OUSOJyLAT9UxkRKu9Ik\"",
		"mtime": "2026-12-10T08:20:27.295Z",
		"size": 93160,
		"path": "../public/photos/camera.jpg"
	},
	"/photos/cans.jpg": {
		"type": "image/jpeg",
		"etag": "\"c986-m2EJRmujQK/uD2qatswWULjTmus\"",
		"mtime": "2026-12-10T08:20:27.295Z",
		"size": 51590,
		"path": "../public/photos/cans.jpg"
	},
	"/photos/cycle.jpg": {
		"type": "image/jpeg",
		"etag": "\"183fe-3pEshYpp8qBY+FGXgRPydDhwgKk\"",
		"mtime": "2026-12-10T08:20:27.295Z",
		"size": 99326,
		"path": "../public/photos/cycle.jpg"
	},
	"/photos/car2.jpg": {
		"type": "image/jpeg",
		"etag": "\"3dc7c-qJSCky01feqoSN1AI3ztsyvKn1A\"",
		"mtime": "2026-12-10T08:20:27.295Z",
		"size": 253052,
		"path": "../public/photos/car2.jpg"
	},
	"/photos/car.jpg": {
		"type": "image/jpeg",
		"etag": "\"2e06f-yo46hGDReIiXxoWb2/0K2EnFBDw\"",
		"mtime": "2026-12-10T08:20:27.295Z",
		"size": 188527,
		"path": "../public/photos/car.jpg"
	},
	"/photos/fridge.jpg": {
		"type": "image/jpeg",
		"etag": "\"29e23-AZixsQ0jBvrVYYxa43sLleWGb+I\"",
		"mtime": "2026-12-10T08:20:27.295Z",
		"size": 171555,
		"path": "../public/photos/fridge.jpg"
	},
	"/photos/dine.jpg": {
		"type": "image/jpeg",
		"etag": "\"215b5-xJ1FJKnauQC28SJ6NsUPYrzjvxM\"",
		"mtime": "2026-12-10T08:20:27.295Z",
		"size": 136629,
		"path": "../public/photos/dine.jpg"
	},
	"/photos/guitar2.jpg": {
		"type": "image/jpeg",
		"etag": "\"fc0e-AJhCnN+fGz0T9tA8NB15By8fkM4\"",
		"mtime": "2026-12-10T08:20:27.296Z",
		"size": 64526,
		"path": "../public/photos/guitar2.jpg"
	},
	"/photos/laptop.jpg": {
		"type": "image/jpeg",
		"etag": "\"13a7d-aXhSgcWCZMsJmW8vdVVBK13oltA\"",
		"mtime": "2026-12-10T08:20:27.296Z",
		"size": 80509,
		"path": "../public/photos/laptop.jpg"
	},
	"/photos/moto.jpg": {
		"type": "image/jpeg",
		"etag": "\"1dd90-tFqORFXLIFQr1iMie/JORhxCBmA\"",
		"mtime": "2026-12-10T08:20:27.296Z",
		"size": 122256,
		"path": "../public/photos/moto.jpg"
	},
	"/photos/phone.jpg": {
		"type": "image/jpeg",
		"etag": "\"229b3-a9pxKWLB8tz5cqEC3Zvt3pf4jB4\"",
		"mtime": "2026-12-10T08:20:27.298Z",
		"size": 141747,
		"path": "../public/photos/phone.jpg"
	},
	"/photos/sofa.jpg": {
		"type": "image/jpeg",
		"etag": "\"1429f-KIjo+/qfoFf9bjNvV4aXoOBFF+w\"",
		"mtime": "2026-12-10T08:20:27.296Z",
		"size": 82591,
		"path": "../public/photos/sofa.jpg"
	},
	"/photos/speaker.jpg": {
		"type": "image/jpeg",
		"etag": "\"11863-1ZD/Et/BNztLcCH8iweRmEjFxnc\"",
		"mtime": "2026-12-10T08:20:27.296Z",
		"size": 71779,
		"path": "../public/photos/speaker.jpg"
	},
	"/photos/phone2.jpg": {
		"type": "image/jpeg",
		"etag": "\"34b20-7WMGowCs3Q0Iv9ysY/Jrz7APRMs\"",
		"mtime": "2026-12-10T08:20:27.296Z",
		"size": 215840,
		"path": "../public/photos/phone2.jpg"
	},
	"/photos/jacket.jpg": {
		"type": "image/jpeg",
		"etag": "\"321d0-DOq/4omNqG3/cOve1SStt0j99Mc\"",
		"mtime": "2026-12-10T08:20:27.296Z",
		"size": 205264,
		"path": "../public/photos/jacket.jpg"
	},
	"/photos/flat.jpg": {
		"type": "image/jpeg",
		"etag": "\"21605-XlIBwS3etnUJ5YH8ObHmExrtEPo\"",
		"mtime": "2026-12-10T08:20:27.295Z",
		"size": 136709,
		"path": "../public/photos/flat.jpg"
	},
	"/photos/tv.jpg": {
		"type": "image/jpeg",
		"etag": "\"15994-FpopgONq20JMJNMq1zLECVYpxwQ\"",
		"mtime": "2026-12-10T08:20:27.297Z",
		"size": 88468,
		"path": "../public/photos/tv.jpg"
	},
	"/photos/sneakers.jpg": {
		"type": "image/jpeg",
		"etag": "\"10807-HDo2S98gFhDouerY6y0SUAo0hjU\"",
		"mtime": "2026-12-10T08:20:27.296Z",
		"size": 67591,
		"path": "../public/photos/sneakers.jpg"
	},
	"/photos/washer.jpg": {
		"type": "image/jpeg",
		"etag": "\"19bce-S8hvJ8rrAarsZEmqfZk+YfPz7wE\"",
		"mtime": "2026-12-10T08:20:27.296Z",
		"size": 105422,
		"path": "../public/photos/washer.jpg"
	},
	"/photos/watch.jpg": {
		"type": "image/jpeg",
		"etag": "\"15f02-AhNwfVBJ9/9unfEDLiqUDsIyvRA\"",
		"mtime": "2026-12-10T08:20:27.298Z",
		"size": 89858,
		"path": "../public/photos/watch.jpg"
	},
	"/photos/table.jpg": {
		"type": "image/jpeg",
		"etag": "\"4e0f6-gkhKROdjtZrQ2/1vUUAEUkoC6N8\"",
		"mtime": "2026-12-10T08:20:27.297Z",
		"size": 319734,
		"path": "../public/photos/table.jpg"
	}
};
// #nitro/virtual/public-assets-node
function readAsset(id) {
	const serverDir = dirname(fileURLToPath(globalThis.__nitro_main__));
	return promises.readFile(resolve(serverDir, public_assets_data_default[id].path));
}
// #nitro/virtual/public-assets
var publicAssetBases = {};
function isPublicAssetURL(id = "") {
	if (public_assets_data_default[id]) return true;
	for (const base in publicAssetBases) if (id.startsWith(base)) return true;
	return false;
}
function getAsset(id) {
	return public_assets_data_default[id];
}
// node_modules/nitro/dist/runtime/internal/static.mjs
var METHODS = /* @__PURE__ */ new Set(["HEAD", "GET"]);
var EncodingMap = {
	gzip: ".gz",
	br: ".br",
	zstd: ".zst"
};
var static_default = defineHandler((event) => {
	if (event.req.method && !METHODS.has(event.req.method)) return;
	let id = decodePath(withLeadingSlash(withoutTrailingSlash(event.url.pathname)));
	let asset;
	const encodings = [...(event.req.headers.get("accept-encoding") || "").split(",").map((e) => EncodingMap[e.trim()]).filter(Boolean).sort(), ""];
	for (const encoding of encodings) for (const _id of [id + encoding, joinURL(id, "index.html" + encoding)]) {
		const _asset = getAsset(_id);
		if (_asset) {
			asset = _asset;
			id = _id;
			break;
		}
	}
	if (!asset) {
		if (isPublicAssetURL(id)) {
			event.res.headers.delete("Cache-Control");
			throw new HTTPError({ status: 404 });
		}
		return;
	}
	if (encodings.length > 1) event.res.headers.append("Vary", "Accept-Encoding");
	if (event.req.headers.get("if-none-match") === asset.etag) {
		event.res.status = 304;
		event.res.statusText = "Not Modified";
		return "";
	}
	const ifModifiedSinceH = event.req.headers.get("if-modified-since");
	const mtimeDate = new Date(asset.mtime);
	if (ifModifiedSinceH && asset.mtime && new Date(ifModifiedSinceH) >= mtimeDate) {
		event.res.status = 304;
		event.res.statusText = "Not Modified";
		return "";
	}
	if (asset.type) event.res.headers.set("Content-Type", asset.type);
	if (asset.etag && !event.res.headers.has("ETag")) event.res.headers.set("ETag", asset.etag);
	if (asset.mtime && !event.res.headers.has("Last-Modified")) event.res.headers.set("Last-Modified", mtimeDate.toUTCString());
	if (asset.encoding && !event.res.headers.has("Content-Encoding")) event.res.headers.set("Content-Encoding", asset.encoding);
	if (asset.size > 0 && !event.res.headers.has("Content-Length")) event.res.headers.set("Content-Length", asset.size.toString());
	return readAsset(id);
});
// #nitro/virtual/routing
var findRouteRules = /* @__PURE__ */ (() => {
	const $0 = [{
		name: "headers",
		route: "/assets/**",
		handler: headers,
		options: { "cache-control": "public, max-age=31536000, immutable" }
	}];
	return (m, p) => {
		let r = [];
		if (p.charCodeAt(p.length - 1) === 47) p = p.slice(0, -1) || "/";
		let s = p.split("/");
		if (s.length > 1) {
			if (s[1] === "assets") r.unshift({
				data: $0,
				params: { "_": s.slice(2).join("/") }
			});
		}
		return r;
	};
})();
var _lazy_0jRgqU = defineLazyEventHandler(() => import("./_chunks/ssr-renderer.mjs"));
var findRoute = /* @__PURE__ */ (() => {
	const data = {
		route: "/**",
		handler: _lazy_0jRgqU
	};
	return ((_m, p) => {
		return {
			data,
			params: { "_": p.slice(1) }
		};
	});
})();
var globalMiddleware = [toEventHandler(static_default)].filter(Boolean);
// node_modules/nitro/dist/runtime/internal/error/prod.mjs
var errorHandler = (error, event) => {
	const res = defaultHandler(error, event);
	return new NodeResponse(typeof res.body === "string" ? res.body : JSON.stringify(res.body, null, 2), res);
};
function defaultHandler(error, event) {
	const unhandled = error.unhandled ?? !HTTPError.isError(error);
	const { status = 500, statusText = "" } = unhandled ? {} : error;
	if (status === 404) {
		const url = event.url || new URL(event.req.url);
		const baseURL = "/";
		if (/^\/[^/]/.test(baseURL) && !url.pathname.startsWith(baseURL)) return {
			status: 302,
			headers: new Headers({ location: `${baseURL}${url.pathname.slice(1)}${url.search}` })
		};
	}
	const headers = new Headers(unhandled ? {} : error.headers);
	headers.set("content-type", "application/json; charset=utf-8");
	return {
		status,
		statusText,
		headers,
		body: {
			error: true,
			...unhandled ? {
				status,
				unhandled: true
			} : typeof error.toJSON === "function" ? error.toJSON() : {
				status,
				statusText,
				message: error.message
			}
		}
	};
}
// #nitro/virtual/error-handler
var errorHandlers = [errorHandler];
async function error_handler_default(error, event) {
	for (const handler of errorHandlers) try {
		const response = await handler(error, event, { defaultHandler });
		if (response) return response;
	} catch (error) {
		console.error(error);
	}
}
// #nitro/virtual/app
function createNitroApp() {
	const captureError = (error, errorCtx) => {
		if (errorCtx?.event) {
			const errors = errorCtx.event.req.context?.nitro?.errors;
			if (errors) errors.push({
				error,
				context: errorCtx
			});
		}
	};
	const h3App = createH3App({ onError(error, event) {
		return error_handler_default(error, event);
	} });
	let appHandler = (req) => {
		req.context ||= {};
		req.context.nitro = req.context.nitro || { errors: [] };
		return h3App.fetch(req);
	};
	return {
		fetch: appHandler,
		h3: h3App,
		hooks: void 0,
		captureError
	};
}
function createH3App(config) {
	const h3App = new H3Core(config);
	h3App["~findRoute"] = (event) => findRoute(event.req.method, event.url.pathname);
	h3App["~middleware"].push(...globalMiddleware);
	h3App["~getMiddleware"] = (event, route) => {
		const pathname = event.url.pathname;
		const method = event.req.method;
		const middleware = [];
		const routeRules = getRouteRules(method, pathname);
		event.context.routeRules = routeRules?.routeRules;
		if (routeRules?.routeRuleMiddleware.length) middleware.push(...routeRules.routeRuleMiddleware);
		middleware.push(...h3App["~middleware"]);
		if (route?.data?.middleware?.length) middleware.push(...route.data.middleware);
		return middleware;
	};
	return h3App;
}
// node_modules/nitro/dist/runtime/internal/app.mjs
var APP_ID = "default";
function useNitroApp() {
	let instance = useNitroApp._instance;
	if (instance) return instance;
	instance = useNitroApp._instance = createNitroApp();
	globalThis.__nitro__ = globalThis.__nitro__ || {};
	globalThis.__nitro__[APP_ID] = instance;
	return instance;
}
function getRouteRules(method, pathname) {
	const m = findRouteRules(method, pathname);
	if (!m?.length) return { routeRuleMiddleware: [] };
	const routeRules = {};
	for (const layer of m) for (const rule of layer.data) {
		const currentRule = routeRules[rule.name];
		if (currentRule) {
			if (rule.options === false) {
				delete routeRules[rule.name];
				continue;
			}
			if (typeof currentRule.options === "object" && typeof rule.options === "object") currentRule.options = {
				...currentRule.options,
				...rule.options
			};
			else currentRule.options = rule.options;
			currentRule.route = rule.route;
			currentRule.params = {
				...currentRule.params,
				...layer.params
			};
		} else if (rule.options !== false) routeRules[rule.name] = {
			...rule,
			params: layer.params
		};
	}
	const middleware = [];
	const orderedRules = Object.values(routeRules).sort((a, b) => (a.handler?.order || 0) - (b.handler?.order || 0));
	for (const rule of orderedRules) {
		if (rule.options === false || !rule.handler) continue;
		middleware.push(rule.handler(rule));
	}
	return {
		routeRules,
		routeRuleMiddleware: middleware
	};
}
// node_modules/nitro/dist/runtime/internal/error/hooks.mjs
function _captureError(error, type) {
	console.error(`[${type}]`, error);
	useNitroApp().captureError?.(error, { tags: [type] });
}
function trapUnhandledErrors() {
	process.on("unhandledRejection", (error) => _captureError(error, "unhandledRejection"));
	process.on("uncaughtException", (error) => _captureError(error, "uncaughtException"));
}
// #nitro/virtual/tracing
var tracingSrvxPlugins = [];
// node_modules/nitro/dist/presets/node/runtime/node-server.mjs
var _parsedPort = Number.parseInt(process.env.NITRO_PORT ?? process.env.PORT ?? "");
var port = Number.isNaN(_parsedPort) ? 3e3 : _parsedPort;
var host = process.env.NITRO_HOST || process.env.HOST;
var cert = process.env.NITRO_SSL_CERT;
var key = process.env.NITRO_SSL_KEY;
var nitroApp = useNitroApp();
serve({
	port,
	hostname: host,
	tls: cert && key ? {
		cert,
		key
	} : void 0,
	fetch: nitroApp.fetch,
	plugins: [...tracingSrvxPlugins]
});
trapUnhandledErrors();
var node_server_default = {};
export { node_server_default as default };
