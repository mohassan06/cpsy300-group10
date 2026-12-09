RG=rg-cpsy300-project-group10
APP=fn-recipes-group10-2026
CA=ca-recipes-group10
LANGRES=lang-recipes-group10-2026
# 1 · AI Language: note its region, delete it, then purge it
#     (a deleted Language resource stays "soft-deleted" for 48 hours unless purged)
LANG_LOC=$(az cognitiveservices account show -g $RG -n $LANGRES --query location -o tsv)
az cognitiveservices account delete -g $RG -n $LANGRES
az cognitiveservices account purge -g $RG -n $LANGRES -l $LANG_LOC
# 2 · Bonus only: Key Vault - delete, then purge (remove the # to run these)
# az keyvault delete -n kv-group10-2026
# az keyvault purge -n kv-group10-2026
# az keyvault list-deleted -o table
# 3 · Everything else: the whole project resource group (5 to 15 minutes)
az group delete -n $RG --yes
# 4 · The proof (screenshot 9)
az group list -o table
az cognitiveservices account list-deleted -o table
