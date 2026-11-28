// GET /api/delivery -> { fee: 5000 }
// One fee for all of Iraq. "zones" is still sent for app versions that are
// already open on a phone (they expect a fee per zone).
import { handler, send } from "./_lib/http.js";
import { DELIVERY } from "./_lib/delivery.js";

export default handler(["GET"], async (req, res) => {
  send(res, { fee: DELIVERY.fee, zones: { baghdad: DELIVERY.fee, provinces: DELIVERY.fee } }, 300);
});
