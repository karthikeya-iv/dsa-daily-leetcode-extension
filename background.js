const ALARM = 'dsa-daily-reminder';
chrome.runtime.onInstalled.addListener(async () => {
  const data = await chrome.storage.local.get(['settings']);
  if (!data.settings) await chrome.storage.local.set({ settings: { reminderEnabled: true, reminderTime: '18:00', studyDays: [1,2,3,4,5], minutes: 45, level: 'intermediate' }, attempts: [], completedDates: [] });
  schedule();
});
chrome.runtime.onStartup.addListener(schedule);
chrome.alarms.onAlarm.addListener(async alarm => {
  if (alarm.name !== ALARM) return;
  const { settings = {} } = await chrome.storage.local.get('settings');
  if (!settings.reminderEnabled || !settings.studyDays?.includes(new Date().getDay())) return;
  chrome.notifications.create('dsa-reminder-' + Date.now(), { type:'basic', iconUrl:'icon.svg', title:'Your DSA practice is ready', message:'Open LeetCode and work on today’s problem. One focused session is enough to make progress.', priority:1 });
});
chrome.runtime.onMessage.addListener((msg, _sender, reply) => {
  if (msg.type === 'schedule') { schedule(); reply({ok:true}); }
  return true;
});
async function schedule() {
  const { settings = {} } = await chrome.storage.local.get('settings');
  chrome.alarms.clear(ALARM);
  if (!settings.reminderEnabled) return;
  const [h,m] = (settings.reminderTime || '18:00').split(':').map(Number);
  const now = new Date(), next = new Date(); next.setHours(h,m,0,0); if (next <= now) next.setDate(next.getDate()+1);
  chrome.alarms.create(ALARM, { when: next.getTime(), periodInMinutes: 60 });
}
