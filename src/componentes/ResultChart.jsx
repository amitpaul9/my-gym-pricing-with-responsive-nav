import React from 'react';
import { Line, LineChart } from 'recharts';

const resultData =[
  {
    "id": 1,
    "name": "Student 1",
    "physics": 78,
    "chemistry": 82,
    "math": 91
  },
  {
    "id": 2,
    "name": "Student 2",
    "physics": 65,
    "chemistry": 74,
    "math": 69
  },
  {
    "id": 3,
    "name": "Student 3",
    "physics": 88,
    "chemistry": 79,
    "math": 85
  },
  {
    "id": 4,
    "name": "Student 4",
    "physics": 92,
    "chemistry": 95,
    "math": 97
  },
  {
    "id": 5,
    "name": "Student 5",
    "physics": 54,
    "chemistry": 61,
    "math": 58
  },
  {
    "id": 6,
    "name": "Student 6",
    "physics": 81,
    "chemistry": 77,
    "math": 84
  },
  {
    "id": 7,
    "name": "Student 7",
    "physics": 69,
    "chemistry": 73,
    "math": 71
  },
  {
    "id": 8,
    "name": "Student 8",
    "physics": 90,
    "chemistry": 87,
    "math": 93
  },
  {
    "id": 9,
    "name": "Student 9",
    "physics": 76,
    "chemistry": 80,
    "math": 79
  },
  {
    "id": 10,
    "name": "Student 10",
    "physics": 83,
    "chemistry": 89,
    "math": 86
  }
]


const ResultChart = () => {
    return (
        <div>
            <LineChart width={600} height={300} data={resultData}>
                <Line dataKey="math"></Line> 
                
            </LineChart>
            
        </div>
    );
};

export default ResultChart;