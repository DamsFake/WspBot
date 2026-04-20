// bot/state.js

const stateStore = new Map();

function getUserState(userId) {
    if (!stateStore.has(userId)) {
        stateStore.set(userId, {
            step: "INIT",
            data: {}
        });
    }
    return stateStore.get(userId);
}

function setUserState(userId, newState) {
    stateStore.set(userId, newState);
}

function clearUserState(userId) {
    stateStore.delete(userId);
}

module.exports = {
    getUserState,
    setUserState,
    clearUserState
};