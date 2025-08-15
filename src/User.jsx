// function User({name,age,email}){
function User({user}){
          return (
                    <div>

                              <h1>User component</h1>
                              {/* <h1>Name={name}</h1>
                              <h1>Age={age}</h1>
                              <h1>Email={email}</h1> */}
                              <hr />
                              <h2>Name:user.name</h2>
                              <h2>Age:user.age</h2>
                              <h2>Email:user.email</h2>
                    </div>
          )
}
export default User;