import React, { useState } from 'react'
import { useDictionary, useDictionaryimg } from '../clientprovider'

function Dictionary() {
    const [inputValue, setInputValue] = useState('')
    const { data, error, isLoading } = useDictionary(inputValue)
    const {data : dataimg,error:erorimg,isLoading:isloadingimg}=useDictionaryimg(inputValue)
    console.log(dataimg);
    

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
          {isloadingimg && <p>درحال بارگذاری عکس...</p>}
{erorimg && <p>عکسی پیدا نشد</p>}

{dataimg && dataimg.length > 0 && (
  <img
    src={dataimg[0].urls.small}
    alt={dataimg[0].alt_description || 'Image'}
    className="rounded"
  />
)}

        </div>
    )
}

export default Dictionary
