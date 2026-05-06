import React from 'react';
import {useRouteError} from 'react-router-dom'

const Error = () => {
    const error = useRouteError();
    return (
        <div>
            <h1>ERROR</h1>
            {
                error.status === 404 ? 
                <h3>404 Page not found</h3> :
                <h3>{error.statusText}</h3> 
            }
        </div>
    );
}

export default Error;
