import { getProcessParams } from '../Helpers/ProcessParams.js'
import { createPathDirectories } from '../../Helpers/Files.js'
import { convertImageToPng } from '../BinFiles/FFmpegCommand.js'
import * as path from 'path'

async function main (drive, categoryDir, srcImagePath) {
  process.stdout.write('*initialize*0*1*')

  const
    dstDir = path.join(drive, 'Categories', categoryDir),
    dstPng = path.join(dstDir, 'title.png')

  createPathDirectories(dstDir)
  process.stdout.write('*converting-images*0*1*')
  await convertImageToPng(srcImagePath, dstPng, 640, 480)
  process.stdout.write('*converting-images*1*1*')
  process.stdout.write('success')
}

const _params_ = getProcessParams()

if (_params_.length < 3) {
  process.stderr.write('category-image-invalid-params')
} else {
  main(_params_[0], _params_[1], _params_[2]).catch((e) => process.stderr.write(e ? e.toString() : 'category-image-error'))
}
