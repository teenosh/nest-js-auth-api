import {
  registerDecorator,
  ValidationOptions,
  ValidationArguments,
} from 'class-validator';

export function IsLessThanOrEqualTo(
  property: string,
  validationOptions?: ValidationOptions,
) {
  return function (object: Object, propertyName: string) {
    registerDecorator({
      name: 'isLessThanOrEqualTo',
      target: object.constructor,
      propertyName: propertyName,
      constraints: [property],
      options: validationOptions,
      validator: {
        validate(value: any, args: ValidationArguments) {
          const [relatedPropertyName] = args.constraints;
          const relatedValue = (args.object as any)[relatedPropertyName];
          
          // Skip validation if either value is not a number (let IsNumber handle that)
          if (typeof value !== 'number' || typeof relatedValue !== 'number') {
            return true;
          }
          
          return value <= relatedValue;
        },
        defaultMessage(args: ValidationArguments) {
          return `${args.property} cannot be greater than ${args.constraints[0]}.`;
        },
      },
    });
  };
}
