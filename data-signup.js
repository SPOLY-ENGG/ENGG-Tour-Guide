// Live public sign-up counts, read from the Day 1-3 attendance Google Sheets
// (they must be shared "Anyone with the link: Viewer" and be native Google Sheets).
// Each tour tab has 15 run slots, 3 columns apart: a "Time n:" row holding the start
// time and a "Total" row holding the pax count (=SUM of the groups listed below).
window.SIGNUP = {
  refreshSeconds: 60,
  // Apps Script web app URL that writes Student Leader attendance (see apps-script/Code.gs).
  writeUrl: 'https://script.google.com/macros/s/AKfycbytdoKTLu2Sjd8pDj8NvZOTPXg6dyWUWlLDcwn4__1McUXLjem7-6vJuw43lAJGxSCsEQ/exec',
  leaderPassword: '8888',
  days: {
    '2027-01-07': { label: 'Day 1', id: '1E382TmwE0e2MHgF0fLw2eU1uC3uSq81ayrGnBNiacDk' },
    '2027-01-08': { label: 'Day 2', id: '1HwiyNOvhrO1V58uQFQiwa8s1Ge1G7GEJPIEVALIwH7Q' },
    '2027-01-09': { label: 'Day 3', id: '1W09puGe9KWEuPwk1D2BWL98ivwV05AVXuMFVeawg8uw' },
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
      '2027-01-06': { label: 'Day 0', id: '1DwrEnaguLsDSlPvjPFYvE-PB4mXkCH5r9KfehocLjtg' },
      '2027-01-07': { label: 'Day 1', id: '1E382TmwE0e2MHgF0fLw2eU1uC3uSq81ayrGnBNiacDk' },
      '2027-01-08': { label: 'Day 2', id: '1HwiyNOvhrO1V58uQFQiwa8s1Ge1G7GEJPIEVALIwH7Q' },
    },
  },
};
