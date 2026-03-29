/// <reference path="./types.d.ts" />

const plugin: TulipPlugin = {
  name: "fathom",

  head() {
    let src = this.config.custom_domain
      ? this.config.custom_domain + "/script.js"
      : "https://cdn.usefathom.com/script.js";

    let attrs = {
      src: src,
      "data-site": this.config.site_id,
      defer: true,
    };

    if (this.config.spa) attrs["data-spa"] = this.config.spa;
    if (this.config.auto === false) attrs["data-auto"] = "false";
    if (this.config.canonical === false) attrs["data-canonical"] = "false";
    if (this.config.honor_dnt) attrs["data-honor-dnt"] = "true";
    if (this.config.excluded_domains) attrs["data-excluded-domains"] = this.config.excluded_domains;
    if (this.config.included_domains) attrs["data-included-domains"] = this.config.included_domains;

    return [{ tag: "script", attrs: attrs }];
  },
};

export default plugin;
