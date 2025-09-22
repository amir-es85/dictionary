import React, { useState } from 'react'
import { useDictionary } from '../clientprovider'

function Dictionary() {
    const [inputValue, setInputValue] = useState('')
    const { data, error, isLoading } = useDictionary(inputValue)

    return (
        <div>
            <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder='کلمه را وارد کنید'
               
            />

            {isLoading && <p>در حال بارگذاری...</p>}
            {error && <p>کلمه پیدا نشد</p>}

            {data?.meanings?.[0]?.definitions?.map((def, i) => (
                <div key={i}>
                    <h3>{def.definition}</h3>

                    <ul>
                        {def.synonyms && def.synonyms.length > 0
                            ? def.synonyms.map((syn, j) => <li key={j}>{syn}</li>)
                            : <li>هیچ مترادفی یافت نشد</li>
                        }
                    </ul>
                </div>
            ))}
        </div>
    )
}

export default Dictionary
