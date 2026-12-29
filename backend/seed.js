import mongoose from 'mongoose'
import Entry from './entry.js'

const { MONGODB_URI, MONGODB_NAME } = process.env

if (!MONGODB_URI || !MONGODB_NAME) {
  console.log('missing MONGODB_URI or MONGODB_NAME')
  process.exit(1)
}

const examples = [
  { author: 'Ala', message: 'Świetna strona!' },
  { author: 'Bartek', message: 'Pozdrowienia dla wszystkich.' },
  { author: 'Celina', message: 'Wpadnę tu jeszcze.' },
]

try {
  await mongoose.connect(MONGODB_URI, { dbName: MONGODB_NAME })
  const result = await Entry.bulkWrite(
    examples.map((example) => ({
      updateOne: { filter: example, update: { $setOnInsert: example }, upsert: true },
    }))
  )
  console.log(`added ${result.upsertedCount} entries`)
} catch (error) {
  console.log('seeding failed:', error.message)
  process.exitCode = 1
} finally {
  await mongoose.disconnect()
}
