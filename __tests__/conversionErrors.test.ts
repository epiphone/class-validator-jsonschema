import { IsIn, IsOptional } from 'class-validator'
import { targetConstructorToSchema, validationMetadatasToSchemas } from '../src'

class BooleanChoice {
  @IsIn([true, false])
  value: boolean
}

describe('schema conversion errors', () => {
  it('reports the class, property, validator and original error', () => {
    class AssessmentItemDto {
      @IsOptional()
      @IsIn([true, false, null])
      value: boolean | null
    }

    expect(() => validationMetadatasToSchemas()).toThrow(
      expect.objectContaining({
        cause: expect.any(TypeError),
        message: expect.stringContaining(
          `${AssessmentItemDto.name}.value with validator isIn: TypeError:`
        ),
      })
    )
  })

  it('still generates schemas for valid boolean choices', () => {
    expect(targetConstructorToSchema(BooleanChoice).properties).toEqual({
      value: { enum: [true, false], type: 'boolean' },
    })
  })
})
