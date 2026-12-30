// Live public sign-up counts, read from the Day 1-3 attendance Google Sheets
// (they must be shared "Anyone with the link: Viewer" and be native Google Sheets).
// Each tour tab has 15 run slots, 3 columns apart: a "Time n:" row holding the start
// time and a "Total" row holding the pax count (=SUM of the groups listed below).
window.SIGNUP = {
  refreshSeconds: 60,
  // Apps Script web app URL that writes Student Leader attendance (see apps-script/Code.gs).
  writeUrl: '',
  leaderPassword: '8888',
  days: {
    '2027-01-07': { label: 'Day 1', id: '1sD_b8HzPlEunY4qrB2ybVhxavHjiG5sF' },
    '2027-01-08': { label: 'Day 2', id: '1r5JJ14CZrExgDbMMDl47AWckbQSLcvmG' },
    '2027-01-09': { label: 'Day 3', id: '13XgBQd8co3hegCz8WlAa1p1_m4fiGme0' },
  },
  tours: [
    { tab: 'Public EEE', label: 'EEE', max: 25 },
    { tab: 'Public MAE', label: 'MAE', max: 25 },
    { tab: 'Public Aero', label: 'Aero', max: 40 },
  ],
  // Secondary school tour counts: the "Sec Tour" tab of the Day 0-2 sheets.
  sec: {
    tab: 'Sec Tour',
    days: {
      '2027-01-06': { label: 'Day 0', id: '1r7FE64vP4x0zkXTRmGy7cpId1SLQjv8G' },
      '2027-01-07': { label: 'Day 1', id: '1sD_b8HzPlEunY4qrB2ybVhxavHjiG5sF' },
      '2027-01-08': { label: 'Day 2', id: '1r5JJ14CZrExgDbMMDl47AWckbQSLcvmG' },
    },
  },
};
