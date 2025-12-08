using System;
using System.Text;
using System.Threading.Tasks;
using ThatsAllToons.Core;
using System.Text.Json;
using System.Collections.Generic;

namespace ThatsAllToons.NodeAdapter
{
    public class Startup
    {
        private static readonly ToonConverter _converter = new ToonConverter();

        public async Task<object> ConvertToToon(object input)
        {
            try 
            {
                byte[] inputBytes;

                if (input is string jsonString)
                {
                    inputBytes = Encoding.UTF8.GetBytes(jsonString);
                }
                else 
                {
                    var serialized = JsonSerializer.Serialize(input);
                    inputBytes = Encoding.UTF8.GetBytes(serialized);
                }

                var resultBytes = await _converter.ConvertToToonAsync(inputBytes);
                return Encoding.UTF8.GetString(resultBytes);
            }
            catch (Exception ex)
            {
                throw new Exception($"Interop Error: {ex.Message}", ex);
            }
        }

        public async Task<object> ConvertFromToon(object input)
        {
            try
            {
                string toonString = input as string;
                if (string.IsNullOrEmpty(toonString))
                {
                    throw new ArgumentException("Input must be a string");
                }

                var toonBytes = Encoding.UTF8.GetBytes(toonString);
                var jsonBytes = await _converter.ConvertFromToonAsync(toonBytes);
                
                var jsonString = Encoding.UTF8.GetString(jsonBytes);
                return jsonString; 
            }
            catch (Exception ex)
            {
                throw new Exception($"Interop Error: {ex.Message}", ex);
            }
        }
    }
}
