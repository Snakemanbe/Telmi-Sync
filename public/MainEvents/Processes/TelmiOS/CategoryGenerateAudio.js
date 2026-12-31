import { getProcessParams } from '../Helpers/ProcessParams.js'
import { getTelmiSyncParams } from '../Helpers/TelmiSyncParams.js'
import { initTmpPath } from '../Helpers/AppPaths.js'
import { createPathDirectories } from '../../Helpers/Files.js'
import { piperTTS } from '../BinFiles/PiperTTSCommand.js'
import { convertAudioToMp3 } from '../BinFiles/FFmpegCommand.js'
import * as fs from 'fs'
import * as path from 'path'

async function main (drive, categoryName, categoryDir) {
  process.stdout.write('*initialize*0*1*')

  const
    params = getTelmiSyncParams(),
    dstDir = path.join(drive, 'Categories', categoryDir),
    dstMp3 = path.join(dstDir, 'title.mp3'),
    ttsDir = initTmpPath('pipertts-category'),
    jsonPath = path.join(ttsDir, 'tts.json'),
    wavPath = path.join(ttsDir, 'title.wav')

  createPathDirectories(dstDir)
  fs.writeFileSync(jsonPath, JSON.stringify({text: categoryName, output_file: wavPath}))

  process.stdout.write('*tts-converting*0*2*')
  await piperTTS(jsonPath, params.piper.voice, params.piper.speaker)
  process.stdout.write('*tts-converting*1*2*')
  await convertAudioToMp3(wavPath, dstMp3, true, false)
  process.stdout.write('*tts-converting*2*2*')
  process.stdout.write('success')
}

const _params_ = getProcessParams()

if (_params_.length < 3) {
  process.stderr.write('category-audio-invalid-params')
} else {
  main(_params_[0], _params_[1], _params_[2]).catch((e) => process.stderr.write(e.toString()))
}
