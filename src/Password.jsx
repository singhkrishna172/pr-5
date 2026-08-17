import { useState } from "react";

function Password() {
const [showPassword, setShowPassword] = useState(false);

return (
<div>
<label>
Password
</label>

<div>
<input type={showPassword ? "text" : "password"} placeholder="Enter your password"/>

<button type="button" onClick={() => setShowPassword(!showPassword)}>
{showPassword ? "Hide" : "Show"}

</button>
</div>
</div>
);
}

export default Password;