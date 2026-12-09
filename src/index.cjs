'use strict';

const { ApickError, request, pollUntilDone } = require('./client.cjs');

const OPS = {
	verifyKyc: { path: "/rest/kyc_verify", method: "POST" },
};

/** eKYC 본인확인 */
function verifyKyc(input, options) {
	return request(OPS.verifyKyc, input, options);
}

function createClient(defaults) {
	const base = defaults || {};
	function bind(fn) { return function (input, options) { return fn(input, Object.assign({}, base, options)); }; }
	return {
		verifyKyc: bind(verifyKyc),
	};
}

module.exports = verifyKyc;
module.exports.default = verifyKyc;
Object.assign(module.exports, { verifyKyc, createClient, ApickError });
