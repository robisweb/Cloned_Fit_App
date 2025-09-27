import React from 'react'
import Welcome from '../components/Welcome'
import ExerciseList from '../components/ExerciseList'
import AddButtom from '../components/AddButton'

const Exercises = ({data}) => (
    <>
        <Welcome 
            username="Raúl"
        />
        <ExerciseList 
            exercises={data}
        />
        <AddButtom />
    </>
)

export default Exercises