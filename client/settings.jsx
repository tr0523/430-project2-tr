const helper = require('./helper.js');
const React = require('react');
const {createRoot} = require('react-dom/client');


const init = () => {
    const root = createRoot(document.getElementById('content'));
    root.render();
};

window.onload = init;