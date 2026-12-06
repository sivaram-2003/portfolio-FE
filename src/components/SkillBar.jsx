function SkillBar({ skill }) {
  const proficiencyWidth = (skill.proficiency / 5) * 100

  return (
    <div className="mb-4">
      <div className="flex justify-between items-center mb-1">
        <span className="text-gray-700 font-medium">{skill.name}</span>
        <span className="text-gray-500 text-sm">{skill.proficiency_label}</span>
      </div>
      <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
        <div
          className="h-full bg-primary-500 rounded-full transition-all duration-500"
          style={{ width: `${proficiencyWidth}%` }}
        ></div>
      </div>
    </div>
  )
}

export default SkillBar
