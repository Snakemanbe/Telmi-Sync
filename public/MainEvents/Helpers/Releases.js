import { requestJson } from './Request.js'

const
  // GitHub repositories of the Snakemanbe fork (FLAM + category folders)
  TELMI_OS_REPOSITORY = 'Snakemanbe/Telmi-story-teller',
  TELMI_SYNC_REPOSITORY = 'Snakemanbe/Telmi-Sync',

  // last published release of a repository, without the pre-releases (the "dev" build) : null if none
  getLatestRelease = async (repository) => {
    const json = await requestJson('https://api.github.com/repos/' + repository + '/releases', {})
    if (!Array.isArray(json)) {
      return null
    }
    return json.find((release) => !release.prerelease && !release.draft) || null
  }

export { TELMI_OS_REPOSITORY, TELMI_SYNC_REPOSITORY, getLatestRelease }
