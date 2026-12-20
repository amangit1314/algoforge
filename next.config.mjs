// Keep Pages assets reachable during a rename and on fork deployments.
const basePath = '/' + (process.env.GITHUB_REPOSITORY?.split('/')[1] || 'kramloom')
export default {
  output: 'export', trailingSlash:true, distDir:'site-export',
  basePath, env:{NEXT_PUBLIC_APP_PATH:basePath}, devIndicators:false
}
