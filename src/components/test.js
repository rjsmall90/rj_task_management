const student_courses_pairs = [ 
    ["58", "Software Engineering"],
    ["17", "Economics"],
    ["29", "Human Biology"],
    ["73", "U.S. History 101"],
    ["73", "Human Biology"],
    ["58", "U.S. History 101"],
    ["17", "Software Engineering"],
    ["29", "Economics"]
]

function studentCoursePairs(pairs) {
    const seen = new Set()
    const course_pairs = new Map
    const course_students = new Map()
    
    pairs.forEach(([student, course]) => {
      if(!course_students.has(student)) {
        course_students.set(student, [])
      }
      course_students.get(student).push(course)
    })
    
    course_students.forEach((courses, student) => {
      course_students.forEach((compCourses, compStudent) => {
        if(student!=compStudent) {
          const pairKey = [student, compStudent].sort().join("-")
          if(!seen.has(pairKey)){
            courses.forEach((course) => {
              if(compCourses.includes(course)){
                seen.add(pairKey)
                course_pairs.set(`${course}`, [`${student}`, `${compStudent}`])
              }
            })
          }
        }
      })
    })
    
    console.log(course_pairs)
    return course_pairs; 
}

studentCoursePairs(student_courses_pairs)


const precursor_steps = [
    ['clean', 'mutate'], 
    ['restart', 'module'],
    ['mutate', 'restart'],   
    ['restart', 'settings'], 
    ['settings', 'clean'], 
    ['module', 'settings'],
    ['module', 'non-existent']
]

const execution_times = [
    ['clean', 2071053-1129],
    ['restart', 2071053-1153],
    ['mutate', 2071053-1130],
    ['module', 2071053-1540],
    ['settings', 2071053-1033]
]

function isStale(precursor, execution) {
    const staleArray=[]
    const executionTimes = new Map(execution)

    for(let i=0; i< precursor.length; i++) {
        const [step, precursorStep] = precursor[i]
        const stepExecutionTime = executionTimes.get(step)
        const precursorExecutionTime = executionTimes.get(precursorStep)
        
        if(stepExecutionTime>precursorExecutionTime || precursorExecutionTime === undefined) {
          staleArray.push(step)
        }
    }
    
    console.log(staleArray)
    return staleArray;
}

isStale(precursor_steps, execution_times)