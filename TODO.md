# TODO

## Auth navbar profile update
- [x] Update `src/router/index.js` auth navigation guard to await `authStore.initializeAuth()`.
- [x] Update `src/pages/LoginPage.vue` to call `authStore.fetchProfile()` after `loginUser()`.
- [x] Run frontend build and verify: login -> navbar shows profile immediately (no refresh).


