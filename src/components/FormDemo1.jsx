import { useState } from "react"
import { useForm } from "react-hook-form"

export const FormDemo1 = () => {

  const [formData, setformData] = useState({})
  const [isSubmited, setisSubmited] = useState(false)
  const {register, handleSubmit} = useForm()
  //register -> object fuction
  //handleSubmit -> function

  const getDataOnSubmit = (data) => {
    console.log("Data : ", data);
    setformData({
      name : data.name,
      age : data.age,
      gender : data.gender,
      skill : data.skill
    })
  }

  return (
    <div className="form-control form-label" style={{textAlign : 'center'}}>
        <h1>Form Demo 1...</h1>
        <br /><br />

        <form onSubmit={handleSubmit(getDataOnSubmit)}>

          <div>
            <label>Name : &nbsp;&nbsp;</label>
            <input type="text" {...register("name")}/>
          </div>
          <br />
          <div>
            <label>Age : &nbsp;&nbsp;</label>
            <input type="text" {...register("age")}/>
          </div>
          <br />
          <div className="form-check">
            <label>Gender : &nbsp;&nbsp;</label>
            Male <input type="radio" value={"Male"} {...register("gender")}/><span>&nbsp;</span>
            Female <input type="radio" value={"Female"} {...register("gender")}/>
          </div>
          <br />
          <div className="form-check">
            <label>Skills : &nbsp;&nbsp;</label>
            JavaScript <input type="checkbox" value={"JavaScript"} {...register("skills")}/><span>&nbsp;</span>
            C <input type="checkbox" value={"C"} {...register("skills")}/><span>&nbsp;</span>
            Cpp <input type="checkbox" value={"Cpp"} {...register("skills")}/>
          </div>
          <br />
          <div>
            <input className="btn btn-primary" type="submit" onClick={() => {setisSubmited(true)}}/>
          </div>

          <br /><br />
          {
              isSubmited && <div>
                <h3>Name : {formData.name}</h3>
                <h3>Age : {formData.age}</h3>
                <h3>Gender : {formData.gender}</h3>
                <h3>Skills : </h3>
                {formData.skill}
              </div>
          }

        </form>

    </div>
  )
}
