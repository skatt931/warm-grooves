// Reviewed label photos, indexed by Discogs ID and one-based gallery position.
// Some editions have only a cover or a full-disc shot. Use their artwork there.
const labels = new Map([
  [373919,5], [2916376,4], [3765228,3], [5581620,3], [2696919,3],
  [35396587,3], [721783,3], [13311626,3], [17722393,3], [11202981,5],
  [3615256,3], [444014,3], [4527412,3], [5515083,3], [773190,5],
  [12112689,4], [3689040,7], [943336,3], [1139484,3], [9385439,5],
  [1199162,3], [2936804,3], [152946,5], [3925223,3], [2012409,3],
  [993259,4], [9078769,3], [14640861,5], [30126572,3], [6473649,3],
  [10559999,3], [9466012,3], [8250317,3], [1727151,3], [3142912,3],
  [1880076,3], [2137428,3], [2227128,3], [6236802,6], [13980605,3],
  [6224514,5], [28537558,6], [3113449,5], [3114789,3], [7097051,3],
  [4492798,4], [3397212,3], [5041027,3], [27035835,3]
]);

export function labelPhoto(record, gallery, side = 0) {
  const first = labels.get(record.id);
  const photo = gallery?.[first - 1 + side];
  if (!first || !photo || (side && (side > 1 || [3689040,28537558,3113449].includes(record.id)))) {
    return record.cover;
  }
  return import.meta.env.PROD ? '/thumbs' + photo.src : photo.src;
}
