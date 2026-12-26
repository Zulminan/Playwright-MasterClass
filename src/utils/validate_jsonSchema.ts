import Ajv from 'ajv'

export function validateJsonSchema(responseBody:object, schema:object){

    const ajv = new Ajv()

    const validate = ajv.compile(schema)

    const validateResult = validate(responseBody)

    const result = {
        'result': validateResult,
        'errors': ajv.errorsText(validate.errors)
    }

    return result

}