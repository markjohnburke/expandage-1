/**
 * Implement Gatsby's Node APIs in this file.
 *
 * See: https://www.gatsbyjs.org/docs/node-apis/
 */

const path = require("path")

// TEMPORARY: show the "Preparing" holding page on every route.
// All original pages and components in src/ are kept untouched.
// To restore the full site, revert this file (or see the full-site-backup branch).
const preparing = path.resolve("./src/templates/preparing.js")

exports.onCreatePage = ({ page, actions }) => {
  if (page.component === preparing) return
  actions.deletePage(page)
  actions.createPage({ ...page, component: preparing })
}
