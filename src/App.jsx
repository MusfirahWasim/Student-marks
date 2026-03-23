import { useState, useMemo } from 'react'
import students from './students'

const SUBJECTS = ['All', 'Mathematics', 'Science', 'English', 'History']

export default function App() {
  const [subject, setSubject] = useState('All')
  const [sortDir, setSortDir] = useState('asc')

  const filtered = useMemo(() => {
    let list = [...students]

    if (subject !== 'All') {
      list = list.filter(s => s.subject === subject)
    }

    list.sort((a, b) =>
      sortDir === 'asc' ? a.marks - b.marks : b.marks - a.marks
    )

    return list
  }, [subject, sortDir])

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#f0fdf4' }}>

      {/* Header */}
      <header className="bg-white border-b border-green-100 sticky top-0 z-10">
        <div className="w-full px-12 py-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 rounded-md bg-green-700 flex items-center justify-center">
              <span className="text-white text-sm font-bold">S</span>
            </div>
            <span className="text-base font-semibold text-green-900">StudentMarks</span>
          </div>
          <span className="text-sm text-green-400 font-mono">
            {filtered.length} / {students.length} students
          </span>
        </div>
      </header>

      <main className="w-full px-12 py-10 flex flex-col gap-6">

        {/* Controls */}
        <div className="flex items-center gap-4 flex-wrap">

          {/* Subject filter */}
          <div className="flex items-center gap-2 flex-wrap">
            {SUBJECTS.map(sub => (
              <button
                key={sub}
                onClick={() => setSubject(sub)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors
                  ${subject === sub
                    ? 'bg-green-700 text-white'
                    : 'bg-white border border-green-200 text-green-700 hover:bg-green-50'
                  }`}
              >
                {sub}
              </button>
            ))}
          </div>

          {/* Sort by marks */}
          <div className="ml-auto flex items-center gap-2">
            <span className="text-xs text-green-500 uppercase tracking-wider font-medium">Sort by Marks</span>
            <button
              onClick={() => setSortDir(d => d === 'asc' ? 'desc' : 'asc')}
              className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium bg-white border border-green-200 text-green-700 hover:bg-green-50 transition-colors"
            >
              {sortDir === 'asc' ? '↑ Low → High' : '↓ High → Low'}
            </button>
          </div>

        </div>

        {/* Table */}
        <div className="bg-white rounded-2xl border border-green-100 overflow-hidden">
          {filtered.length === 0 ? (
            <div className="py-24 flex flex-col items-center justify-center gap-3 text-center">
              <span className="text-4xl">🔍</span>
              <p className="text-sm font-medium text-green-700">No students found</p>
              <p className="text-xs text-green-400">Try a different subject</p>
            </div>
          ) : (
            <table className="w-full">
              <thead className="bg-green-50 border-b border-green-100">
                <tr>
                  <th className="px-5 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-green-700">#</th>
                  <th className="px-5 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-green-700">Student Name</th>
                  <th className="px-5 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-green-700">Subject</th>
                  <th className="px-5 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-green-700">Marks</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((student, i) => (
                  <tr
                    key={student.id}
                    className={`border-b border-green-50 hover:bg-green-50 transition-colors ${i % 2 === 0 ? 'bg-white' : 'bg-green-50/30'}`}
                  >
                    <td className="px-5 py-4 text-sm font-mono text-green-400">{i + 1}</td>

                    <td className="px-5 py-4 text-sm font-medium text-green-900">{student.name}</td>

                    <td className="px-5 py-4">
                      <span className="text-sm text-green-700 bg-green-50 border border-green-100 px-3 py-1 rounded-full">
                        {student.subject}
                      </span>
                    </td>

                    <td className="px-5 py-4 text-sm font-semibold text-green-900 font-mono">
                      {student.marks} <span className="text-green-400 font-normal">/ 100</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

      </main>
    </div>
  )
}
